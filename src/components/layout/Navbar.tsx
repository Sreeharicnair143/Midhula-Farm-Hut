"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, MessageCircle, X } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-[#F3F5F3]/10 bg-[#090D10]/86 backdrop-blur-xl"
          : "bg-gradient-to-b from-[#090D10]/82 via-[#090D10]/38 to-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-3 sm:px-8 lg:px-12">
        <a
          href="#hero"
          className="group flex min-h-[44px] items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#48CDD2]"
        >
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/brand/logo.webp"
              alt={`${SITE_CONFIG.name} metallic emblem`}
              width={44}
              height={44}
              priority
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-sm font-semibold tracking-[0.12em] text-[#F3F5F3] uppercase sm:text-base">
              {SITE_CONFIG.name}
            </span>
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#48CDD2] uppercase">
              Thrissur · Kerala
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {SITE_CONFIG.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-[44px] items-center text-xs font-medium tracking-[0.16em] text-[#F3F5F3]/78 uppercase transition-colors hover:text-[#48CDD2]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[44px] items-center gap-2 rounded-full border border-[#A9D84E]/45 bg-[#A9D84E]/12 px-5 py-2 text-xs font-semibold tracking-[0.12em] text-[#A9D84E] uppercase transition hover:border-[#A9D84E] hover:bg-[#A9D84E] hover:text-[#090D10] sm:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F3F5F3]/15 bg-[#141B20]/80 text-[#F3F5F3] transition hover:border-[#48CDD2]/60 md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#F3F5F3]/10 bg-[#090D10]/96 px-5 py-6 backdrop-blur-2xl md:hidden"
        >
          <div className="flex flex-col gap-2">
            {SITE_CONFIG.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center border-b border-[#F3F5F3]/8 font-display text-lg font-medium tracking-[0.06em] text-[#F3F5F3]/90 uppercase transition-colors hover:text-[#48CDD2]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-4 flex flex-col gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#D52F91] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#F3F5F3] uppercase"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Enquire on WhatsApp</span>
              </a>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#F3F5F3]/20 px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#F3F5F3] uppercase"
              >
                Follow {SITE_CONFIG.instagramHandle}
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
