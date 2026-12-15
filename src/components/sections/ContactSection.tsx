"use client";

import { ArrowUpRight, Instagram, MapPin, MessageCircle } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative z-10 overflow-hidden border-t border-[#F3F5F3]/10 bg-[#090D10] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_50%_15%,rgba(72,205,210,0.16),transparent_70%),radial-gradient(ellipse_45%_45%_at_80%_85%,rgba(213,47,145,0.14),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="caustic-sheen pointer-events-none absolute inset-0 opacity-35"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="surface-glass mx-auto max-w-5xl rounded-3xl px-6 py-14 text-center sm:px-12 sm:py-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#F3F5F3]/15 bg-[#090D10]/70 px-4 py-1.5 font-mono text-[11px] tracking-[0.2em] text-[#48CDD2] uppercase">
            <MapPin className="h-3.5 w-3.5" />
            <span>{SITE_CONFIG.location}</span>
          </div>

          <h2 className="mx-auto mt-6 max-w-3xl font-display text-3xl font-bold tracking-[-0.03em] text-[#F3F5F3] uppercase sm:text-5xl lg:text-6xl">
            Ready To Explore The Aquatic World?
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#9AA8A5] sm:text-lg">
            Connect directly with Midhula Farm Hut on WhatsApp or follow our
            latest farm updates on Instagram.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[48px] w-full items-center justify-center gap-3 rounded-full bg-[#A9D84E] px-8 py-4 text-xs font-bold tracking-[0.16em] text-[#090D10] uppercase shadow-[0_12px_36px_rgba(169,216,78,0.24)] transition hover:bg-[#b8e461] sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Enquire on WhatsApp</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[48px] w-full items-center justify-center gap-3 rounded-full border border-[#D52F91]/60 bg-[#D52F91]/15 px-8 py-4 text-xs font-semibold tracking-[0.16em] text-[#F3F5F3] uppercase transition hover:bg-[#D52F91] sm:w-auto"
            >
              <Instagram className="h-4 w-4" />
              <span>Follow on Instagram</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
