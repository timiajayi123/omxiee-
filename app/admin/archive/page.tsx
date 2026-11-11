"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Archive, ExternalLink, Image as ImageIcon, Loader2, Plus, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { DEFAULT_ARCHIVE_CONFIG, parseArchiveConfig, type ArchiveConfig, type ArchiveItem } from "@/lib/archiveConfig.shared";

function Field({ label, value, onChange, hint, multiline = false }: { label: string; value: string; onChange: (value: string) => void; hint?: string; multiline?: boolean }) {
  const className = "w-full rounded-lg border border-zinc-200 bg-white px-3 py-2.5 text-sm outline-none transition placeholder:text-zinc-300 focus:border-black";
  return <label className="block"><span className="mb-1.5 block text-[11px] font-semibold text-zinc-700">{label}</span>{multiline ? <textarea className={`${className} min-h-24 resize-y`} value={value} onChange={(event) => onChange(event.target.value)} /> : <input className={className} value={value} onChange={(event) => onChange(event.target.value)} />}{hint && <span className="mt-1 block text-[10px] leading-4 text-zinc-400">{hint}</span>}</label>;
}

function ImagePreview({ src, alt, compact = false }: { src: string; alt: string; compact?: boolean }) {
  return <div className={`relative overflow-hidden rounded-xl bg-zinc-100 ${compact ? "aspect-[4/3]" : "aspect-[16/8]"}`}><div className="grid h-full w-full place-items-center text-zinc-400"><ImageIcon size={22} /></div><img src={src} alt={alt} className="absolute inset-0 h-full w-full object-cover" onError={(event) => { event.currentTarget.style.display = "none"; }} /></div>;
}

export default function ArchiveAdminPage() {
  const [config, setConfig] = useState<ArchiveConfig>(DEFAULT_ARCHIVE_CONFIG);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [schemaMissing, setSchemaMissing] = useState(false);

  useEffect(() => { (async () => {
    try {
      const response = await fetch("/api/admin", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "get", collection: "settings", id: "global_settings" }) });
      if (response.ok) setConfig(parseArchiveConfig((await response.json()).archiveConfig));
    } catch { toast.error("Could not load archive settings."); }
    finally { setLoading(false); }
  })(); }, []);

  const update = (key: Exclude<keyof ArchiveConfig, "archiveItems">, value: string) => setConfig((current) => ({ ...current, [key]: value }));
  const updateItem = (index: number, key: keyof ArchiveItem, value: string) => setConfig((current) => ({ ...current, archiveItems: current.archiveItems.map((item, itemIndex) => itemIndex === index ? { ...item, [key]: value } : item) }));
  const addItem = () => setConfig((current) => ({ ...current, archiveItems: [...current.archiveItems, { no: String(current.archiveItems.length + 1).padStart(3, "0"), name: "New archive piece", date: "DD.MM.YY", status: "IN DEVELOPMENT", image: current.studioImage, biography: "A short note about this garment." }] }));
  const removeItem = (index: number) => setConfig((current) => ({ ...current, archiveItems: current.archiveItems.filter((_, itemIndex) => itemIndex !== index) }));
  const save = async () => {
    setSaving(true); setSchemaMissing(false);
    try {
      const response = await fetch("/api/admin", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "update", collection: "settings", id: "global_settings", data: { archiveConfig: JSON.stringify(config) } }) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) { const message = String(result.error || "Could not save archive settings."); setSchemaMissing(/attribute|archiveConfig|unknown/i.test(message)); throw new Error(message); }
      toast.success("Archive saved. Your homepage is updated.");
    } catch (error: any) { toast.error(error.message || "Could not save archive settings."); }
    finally { setSaving(false); }
  };

  if (loading) return <div className="grid min-h-[60vh] place-items-center"><Loader2 className="animate-spin" /></div>;
  return <div className="mx-auto max-w-6xl p-5 pb-28 sm:p-9 lg:p-12">
    <header className="mb-8 flex flex-col gap-4 border-b border-zinc-200 pb-7 sm:flex-row sm:items-end sm:justify-between"><div><p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">Homepage content</p><h1 className="text-3xl font-black tracking-tight sm:text-4xl">Archive</h1><p className="mt-2 max-w-xl text-sm text-zinc-500">Edit what people see. Start with the room and archive pieces below; the rest is optional.</p></div><Link href="/" target="_blank" className="inline-flex w-fit items-center gap-2 text-xs font-bold underline underline-offset-4">Preview site <ExternalLink size={14} /></Link></header>

    {schemaMissing && <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"><b>One-time Appwrite setup:</b> run <code>npm run setup:archive</code> before saving.</div>}

    <section className="mb-7 overflow-hidden rounded-2xl border border-zinc-200 bg-white"><div className="grid lg:grid-cols-[1.1fr_.9fr]"><div className="p-5 sm:p-7"><p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-zinc-400">01 / First impression</p><h2 className="mb-5 text-xl font-bold">The living room</h2><div className="space-y-4"><Field label="Brand name" value={config.brandName} onChange={(value) => update("brandName", value)} /><Field label="Main headline" value={config.headline} onChange={(value) => update("headline", value)} /><Field label="Italic headline" value={config.headlineItalic} onChange={(value) => update("headlineItalic", value)} /><Field label="Short introduction" value={config.introduction} onChange={(value) => update("introduction", value)} multiline /><Field label="Room image URL" value={config.roomImage} onChange={(value) => update("roomImage", value)} hint="Paste the direct link to your image." /></div></div><div className="bg-zinc-100 p-5 sm:p-7"><p className="mb-3 text-[10px] font-bold uppercase tracking-widest text-zinc-400">Live image preview</p><ImagePreview src={config.roomImage} alt="Living room preview" /><p className="mt-4 text-xs leading-5 text-zinc-500">This image sits behind the opening message on the homepage.</p></div></div></section>

    <section className="mb-7 rounded-2xl border border-zinc-200 bg-white p-5 sm:p-7"><div className="mb-6 flex flex-wrap items-end justify-between gap-3"><div><p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-zinc-400">02 / Your pieces</p><h2 className="text-xl font-bold">The digital archive</h2><p className="mt-1 text-xs text-zinc-500">One card equals one garment or artefact on the homepage.</p></div><button onClick={addItem} className="inline-flex items-center gap-2 rounded-lg bg-black px-3 py-2 text-[11px] font-bold text-white"><Plus size={15} /> Add piece</button></div><div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{config.archiveItems.map((item, index) => <article key={`${item.no}-${index}`} className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50"><ImagePreview src={item.image} alt={`${item.name} preview`} compact /><div className="space-y-3 p-4"><div className="flex items-center justify-between"><p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Piece {String(index + 1).padStart(2, "0")}</p><button disabled={config.archiveItems.length === 1} onClick={() => removeItem(index)} className="text-zinc-400 hover:text-red-600 disabled:opacity-30" aria-label={`Remove ${item.name}`}><Trash2 size={16} /></button></div><Field label="Piece name" value={item.name} onChange={(value) => updateItem(index, "name", value)} /><div className="grid grid-cols-2 gap-3"><Field label="Archive no." value={item.no} onChange={(value) => updateItem(index, "no", value)} /><Field label="Status" value={item.status} onChange={(value) => updateItem(index, "status", value)} /></div><Field label="Release date" value={item.date} onChange={(value) => updateItem(index, "date", value)} /><Field label="Image URL" value={item.image} onChange={(value) => updateItem(index, "image", value)} /><Field label="Why it matters" value={item.biography} onChange={(value) => updateItem(index, "biography", value)} multiline /></div></article>)}</div></section>

    <section className="mb-7 rounded-2xl border border-zinc-200 bg-white p-5 sm:p-7"><p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-zinc-400">03 / Seen outside</p><h2 className="mb-1 text-xl font-bold">Studio vs. real life</h2><p className="mb-5 text-xs text-zinc-500">Visitors can switch between these two images.</p><div className="grid gap-5 md:grid-cols-2"><div><ImagePreview src={config.studioImage} alt="Studio preview" compact /><div className="mt-3 space-y-3"><Field label="Studio image URL" value={config.studioImage} onChange={(value) => update("studioImage", value)} /></div></div><div><ImagePreview src={config.realLifeImage} alt="Real life preview" compact /><div className="mt-3 space-y-3"><Field label="Real-life image URL" value={config.realLifeImage} onChange={(value) => update("realLifeImage", value)} /></div></div></div></section>

    <details className="mb-8 rounded-2xl border border-zinc-200 bg-white"><summary className="cursor-pointer list-none px-5 py-5 sm:px-7"><span className="text-sm font-bold">Optional finishing touches</span><span className="ml-3 text-xs text-zinc-400">Unposted folder, hidden notes, and offline secret</span></summary><div className="grid gap-5 border-t border-zinc-100 p-5 sm:grid-cols-2 sm:p-7"><Field label="Location stamp" value={config.location} onChange={(value) => update("location", value)} /><Field label="Small hero label" value={config.eyebrow} onChange={(value) => update("eyebrow", value)} /><Field label="Hidden room note" value={config.roomNote} onChange={(value) => update("roomNote", value)} multiline /><Field label="Field test headline" value={config.fieldTestTitle} onChange={(value) => update("fieldTestTitle", value)} /><Field label="Field test italic line" value={config.fieldTestItalic} onChange={(value) => update("fieldTestItalic", value)} /><Field label="Unposted heading" value={config.unpostedTitle} onChange={(value) => update("unpostedTitle", value)} /><Field label="Unposted italic line" value={config.unpostedItalic} onChange={(value) => update("unpostedItalic", value)} /><Field label="Unposted description" value={config.unpostedCopy} onChange={(value) => update("unpostedCopy", value)} multiline /><Field label="Unposted image 1 URL" value={config.unpostedImageOne} onChange={(value) => update("unpostedImageOne", value)} /><Field label="Unposted image 2 URL" value={config.unpostedImageTwo} onChange={(value) => update("unpostedImageTwo", value)} /><Field label="Offline secret headline" value={config.secretTitle} onChange={(value) => update("secretTitle", value)} multiline /><Field label="Offline secret message" value={config.secretMessage} onChange={(value) => update("secretMessage", value)} multiline /></div></details>

    <div className="mb-4 flex items-center gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3"><Archive size={17} className="text-zinc-400" /><p className="text-xs text-zinc-500">Saved archive changes are included in the existing TIMZI Hub settings sync.</p></div>
    <div className="fixed bottom-0 left-0 right-0 z-20 border-t border-zinc-200 bg-white/95 p-4 backdrop-blur lg:left-72"><div className="mx-auto flex max-w-6xl justify-end"><button onClick={save} disabled={saving} className="inline-flex min-w-40 items-center justify-center gap-2 rounded-lg bg-black px-5 py-3 text-xs font-bold text-white disabled:opacity-50">{saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}{saving ? "Saving…" : "Save changes"}</button></div></div>
  </div>;
}
