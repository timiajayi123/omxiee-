"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getPublicMediaUrl } from "@/lib/publicMedia";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/storefront" },
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "Track Order", href: "/track-order" },
];

const informationLinks = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Shipping Rules", href: "/delivery-policy" },
];

export default function Footer() {
  const pathname = usePathname();

  // The shop uses a full-viewport fixed background; a global footer behind it
  // reads as a rendering glitch rather than a separate page section.
  if (pathname === "/storefront") return null;

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-black via-zinc-950 to-black text-white">
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-20 md:px-12 md:pb-10 md:pt-28 lg:px-20">
        <a
          href="https://snapchat.com/t/Bt7uOu1M"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit TIMZI Web on Snapchat"
          className="group block w-fit transition-opacity hover:opacity-75"
        >
          <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.3em] text-white/40 md:text-xs">
            Powered by
          </span>
          <span className="flex items-center font-black italic tracking-[-0.09em] text-white">
            <img
              src="/placeholder.svg"
              alt="T"
              className="h-16 w-16 shrink-0 object-contain brightness-0 invert md:h-20 md:w-20"
            />
            <span className="-ml-2.5 text-4xl leading-none md:-ml-3.5 md:text-6xl">
              IMZI
            </span>
          </span>
        </a>

        <div className="mt-12 h-px w-full bg-gradient-to-r from-white/20 via-white/10 to-transparent md:mt-16" />

        <div className="grid gap-14 py-14 md:grid-cols-[1fr_auto] md:items-end md:py-20">
          <Link
            href="/"
            className="group inline-flex w-fit items-center gap-4 md:gap-5"
            aria-label="YOUR BRAND home"
          >
            <img
              src={getPublicMediaUrl("/placeholder.svg")}
              alt=""
              className="h-16 w-16 object-contain brightness-0 invert transition-transform duration-500 group-hover:scale-105 md:h-20 md:w-20"
            />
            <span className="text-2xl font-black italic tracking-[-0.06em] md:text-4xl">
              YOUR BRAND
            </span>
          </Link>

          <div className="grid grid-cols-2 gap-12 sm:gap-20">
            <nav aria-label="Footer navigation">
              <p className="mb-4 text-[9px] font-semibold uppercase tracking-[0.22em] text-white/30">
                Navigate
              </p>
              <div className="flex flex-col items-start gap-3">
                {navigationLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </nav>

            <nav aria-label="Information">
              <p className="mb-4 text-[9px] font-semibold uppercase tracking-[0.22em] text-white/30">
                Information
              </p>
              <div className="flex flex-col items-start gap-3">
                {informationLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </nav>
          </div>
        </div>

        <div className="flex flex-col gap-5 border-t border-white/10 pt-6 text-[10px] font-medium uppercase tracking-[0.18em] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <p>© {new Date().getFullYear()} YOUR BRAND. All rights reserved.</p>
            <Link href="/admin" className="transition-colors hover:text-white">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
