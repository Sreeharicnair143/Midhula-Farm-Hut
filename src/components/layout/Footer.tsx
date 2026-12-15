import Image from "next/image";
import { ArrowUpRight, Instagram, MapPin, MessageCircle } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-[#F3F5F3]/10 bg-[#090D10]">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <div className="h-13 w-13 shrink-0 overflow-hidden rounded-full">
                <Image
                  src="/brand/logo.webp"
                  alt={`${SITE_CONFIG.name} metallic emblem`}
                  width={52}
                  height={52}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="font-display text-lg font-semibold tracking-[0.08em] text-[#F3F5F3] uppercase">
                  {SITE_CONFIG.name}
                </p>
                <p className="font-mono text-xs tracking-[0.18em] text-[#A9D84E] uppercase">
                  Ornamental Fish Farm
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#9AA8A5]">
              Freshwater guppies, platies, ornamental cichlids, crayfish,
              freshwater shrimp, and farm care from {SITE_CONFIG.name} in{" "}
              {SITE_CONFIG.location}.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 text-xs text-[#F3F5F3]/75">
              <MapPin className="h-3.5 w-3.5 text-[#48CDD2]" />
              <span>{SITE_CONFIG.location}</span>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#9AA8A5] uppercase">
              Sections
            </p>
            <ul className="mt-4 space-y-1.5 text-sm">
              {SITE_CONFIG.navLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-[44px] items-center text-[#F3F5F3]/78 transition-colors hover:text-[#48CDD2]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#9AA8A5] uppercase">
              Connect Directly
            </p>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-panel group flex min-h-[56px] items-center justify-between rounded-xl px-4 py-3 transition hover:border-[#A9D84E]/50"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle className="h-4 w-4 text-[#A9D84E]" />
                  <div>
                    <p className="text-xs font-semibold tracking-[0.1em] text-[#F3F5F3] uppercase">
                      WhatsApp Enquiry
                    </p>
                    <p className="text-xs text-[#9AA8A5]">
                      {SITE_CONFIG.whatsappDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#9AA8A5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A9D84E]" />
              </a>

              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-panel group flex min-h-[56px] items-center justify-between rounded-xl px-4 py-3 transition hover:border-[#D52F91]/55"
              >
                <div className="flex items-center gap-3">
                  <Instagram className="h-4 w-4 text-[#D52F91]" />
                  <div>
                    <p className="text-xs font-semibold tracking-[0.1em] text-[#F3F5F3] uppercase">
                      Instagram
                    </p>
                    <p className="text-xs text-[#9AA8A5]">
                      {SITE_CONFIG.instagramHandle} ·{" "}
                      {SITE_CONFIG.instagramStats.followers} Followers
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#9AA8A5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D52F91]" />
              </a>
            </div>
          </div>
        </div>

        <div className="aquatic-rule my-10" />

        <div className="flex flex-col items-start justify-between gap-4 text-xs text-[#9AA8A5] sm:flex-row sm:items-center">
          <p>
            © {year} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p className="font-mono tracking-[0.14em] uppercase">
            Thrissur, Kerala · Freshwater Ornamental Aquatics
          </p>
        </div>
      </div>
    </footer>
  );
}
