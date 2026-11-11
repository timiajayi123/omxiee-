"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown, Eye, Grid2X2, Play, Plus, X } from "lucide-react";
import { DEFAULT_ARCHIVE_CONFIG, type ArchiveConfig } from "@/lib/archiveConfig.shared";

export default function Home() {
  const [studio, setStudio] = useState(true);
  const [openNote, setOpenNote] = useState<string | null>(null);
  const [config, setConfig] = useState<ArchiveConfig>(DEFAULT_ARCHIVE_CONFIG);
  useEffect(() => {
    document.body.classList.add("archive-home");
    fetch("/api/archive-config").then((response) => response.ok ? response.json() : null).then((data) => data && setConfig(data)).catch(() => undefined);
    return () => document.body.classList.remove("archive-home");
  }, []);
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return <main className="artifact-site">
    <section className="room" id="top" style={{ "--room-image": `url("${config.roomImage.replace(/"/g, "")}")` } as React.CSSProperties}>
      <div className="room-grain" />
      <nav className="archive-nav"><a className="wordmark" href="#top">{config.brandName.split(" ").map((part, index) => <span className="brand-part" key={part}>{part}{index < config.brandName.split(" ").length - 1 && <br />}</span>)}<sup>®</sup></a><p className="nav-stamp">{config.location}<br />PRIVATE ARCHIVE</p><button className="menu-dot" onClick={() => go("archive")} aria-label="Open archive"><i /><i /><i /><i /></button></nav>
      <div className="room-copy"><p className="eyebrow">{config.eyebrow}</p><h1>{config.headline}<br /><em>{config.headlineItalic}</em></h1><p className="intro">{config.introduction}</p><button className="enter-link" onClick={() => go("archive")}>ENTER THE ROOM <ArrowUpRight size={15} /></button></div>
      <div className="objects" aria-label="Clickable objects in the living room">
        <button className="object radio" onClick={() => go("sound")}><span className="object-tag">PLAYLIST_06</span><span className="radio-body"><b /></span></button>
        <button className="object jacket" onClick={() => go("archive")}><span className="coat"><i /><i /></span><span className="object-tag">THE RAIL / 03 PIECES</span></button>
        <button className="object poster" onClick={() => go("unposted")}><span>NO<br />MORE<br /><i>PERFECT</i><br />PICTURES</span><span className="object-tag">UNPOSTED</span></button>
        <button className="object lamp" onClick={() => setOpenNote(config.roomNote)}><span /><span className="object-tag">READ NOTE</span></button>
      </div>
      <button className="scroll-hint" onClick={() => go("archive")}>SCROLL TO LOOK <ChevronDown size={15} /></button><p className="room-coordinates">OBJECTS ARE DOORS. CLICK ONE.</p>
    </section>
    <section className="ticker"><div>NOT A COLLECTION. A RECORD. &nbsp; • &nbsp; WORN OUTSIDE THE STUDIO. &nbsp; • &nbsp; NOT A COLLECTION. A RECORD. &nbsp; • &nbsp; WORN OUTSIDE THE STUDIO. &nbsp; • &nbsp;</div></section>
    <section className="archive-section" id="archive"><div className="section-head"><p className="eyebrow">THE DIGITAL ARCHIVE / INDEX 2026</p><h2>THE THINGS<br />WE KEPT.</h2><p className="side-copy">Limited pieces leave evidence behind. Browse their original release, their wearing-in, and what they became after.</p></div><div className="archive-grid">{config.archiveItems.map((item, index) => <article className={`artifact a${(index % 3) + 1}`} key={item.no}><div className="artifact-image"><img src={item.image} alt="" /><span>ARCHIVE {item.no}</span><button onClick={() => setOpenNote(`${item.name}\nReleased ${item.date}. Status: ${item.status}.\n\n${item.biography}`)} aria-label={`Read ${item.name}`}><Plus size={18} /></button></div><div className="artifact-meta"><p>{item.date} / {item.status}</p><h3>{item.name}</h3><span>VIEW BIOGRAPHY <ArrowUpRight size={13} /></span></div></article>)}</div><button className="archive-button">OPEN FULL INDEX <ArrowUpRight size={16} /></button></section>
    <section className="lived-section" id="sound"><div className="lived-copy"><p className="eyebrow">FIELD TEST / 001</p><h2>{config.fieldTestTitle}<br /><em>{config.fieldTestItalic}</em></h2><p>A garment changes once it leaves a white wall. Toggle the room and see it where it actually gets worn.</p><div className="view-toggle" role="group" aria-label="Image view"><button className={studio ? "active" : ""} onClick={() => setStudio(true)}>STUDIO</button><button className={!studio ? "active" : ""} onClick={() => setStudio(false)}>REAL LIFE</button></div></div><div className={`lived-image ${studio ? "studio" : "real"}`}><img src={studio ? config.studioImage : config.realLifeImage} alt={studio ? "Studio garment view" : "Garment worn outside"} /><div className="image-label">{studio ? "STUDIO LIGHT / 15:21" : "UNIVERSITY CORRIDOR / 18:04"}</div><div className="image-scribble">worn<br />properly</div></div></section>
    <section className="unposted" id="unposted"><div className="unposted-title"><p className="eyebrow">FOLDER_07 / NOT FOR RELEASE</p><h2>{config.unpostedTitle}<br /><em>{config.unpostedItalic}</em></h2><p>{config.unpostedCopy}</p><button onClick={() => setOpenNote("VOICE NOTE / 00:17\n\n‘No, leave that one in. It feels more like the night than the clean one.’")}>PLAY VOICE NOTE <Play size={12} fill="currentColor" /></button></div><div className="contact-sheet"><div className="tape">DO NOT POLISH</div><img src={config.unpostedImageOne} alt="Blurry night outtake" /><img src={config.unpostedImageTwo} alt="Outtake of garments" /><div className="flash">✳<br /><small>nothing to see<br />but everything</small></div></div></section>
    <section className="lifecycle" id="secrets"><p className="eyebrow">THE LIFECYCLE</p><div className="life-line">{["IN DEVELOPMENT", "CLASSIFIED", "RELEASED", "ARCHIVED"].map((item, i) => <div className={i === 2 ? "now" : ""} key={item}><b>0{i + 1}</b><span>{item}</span></div>)}</div><div className="secret-card"><Grid2X2 size={36} /><div><p>OFFLINE SECRET / 03</p><h3>{config.secretTitle}</h3></div><button onClick={() => setOpenNote(`SECRET UNLOCKED\n\n${config.secretMessage}`)}>REVEAL <ArrowUpRight size={14} /></button></div></section>
    <footer className="archive-footer"><a className="wordmark" href="#top">{config.brandName.split(" ").map((part, index) => <span className="brand-part" key={part}>{part}{index < config.brandName.split(" ").length - 1 && <br />}</span>)}<sup>®</sup></a><p>AN INDEPENDENT CLOTHING ARCHIVE<br />{config.location} / EVERYWHERE AFTER</p><a href="mailto:hello@example.com">WRITE TO US <ArrowUpRight size={14} /></a></footer>
    {openNote && <div className="note-overlay" onClick={() => setOpenNote(null)} role="dialog" aria-modal="true"><div className="note" onClick={(e) => e.stopPropagation()}><button onClick={() => setOpenNote(null)} aria-label="Close"><X size={17} /></button><Eye size={19} /><p>{openNote}</p><span>ARCHIVE NOTE / CLOSE TO RETURN</span></div></div>}
  </main>;
}
