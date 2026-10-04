"use client";

import React from "react";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import Image from "next/image";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/constants";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const defaultWaUrl = getWhatsAppUrl(
    "Halo Dreamzinc! Saya ingin konsultasi pengerjaan/bimbingan tugas akhir & skripsi IT."
  );

  return (
    <>
      <footer className="bg-card/50 text-card-foreground pt-14 pb-10 px-4 sm:px-6 border-t border-border">
        <div className="mx-auto max-w-5xl">

          {/* Main Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-10">

            {/* Brand (5 cols) */}
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-2">
                <Image
                  src="/android-chrome-512x512.png"
                  alt="Dreamzinc Logo"
                  width={20}
                  height={20}
                  className="h-5 w-5 rounded-sm"
                />
                <span className="font-mono text-sm font-semibold text-foreground">
                  dreamzinc<span className="text-muted-foreground">.id</span>
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed max-w-sm">
                Jasa pengerjaan & bimbingan skripsi/tugas akhir untuk mahasiswa IT. Dari bikin program sampai lolos sidang.
              </p>
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-foreground/60" />
                <span>Status: Menerima Klien Baru</span>
              </div>
            </div>

            {/* Navigation (3 cols) */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Navigasi
              </h4>
              <div className="flex flex-col gap-2 text-xs">
                <a href="#workflow" className="text-muted-foreground hover:text-foreground transition-colors">Workflow</a>
                <a href="#kalkulator" className="text-muted-foreground hover:text-foreground transition-colors">Calculator</a>
                <a href="#portfolio" className="text-muted-foreground hover:text-foreground transition-colors">Projects</a>
                <a href="#testimoni" className="text-muted-foreground hover:text-foreground transition-colors">Reviews</a>
                <a href="#faq" className="text-muted-foreground hover:text-foreground transition-colors">FAQ</a>
              </div>
            </div>

            {/* Contact (4 cols) */}
            <div className="md:col-span-4 space-y-3">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Kontak
              </h4>
              <div className="flex flex-col gap-2.5 text-xs">
                <a
                  href={defaultWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group"
                >
                  <span className="font-mono">WA:</span>
                  <span>{SITE_CONFIG.whatsappDisplay}</span>
                  <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>

                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Mail className="h-3 w-3" />
                  <span>{SITE_CONFIG.email}</span>
                </a>

                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <span className="font-mono">IG:</span>
                  <span>{SITE_CONFIG.instagram}</span>
                </a>
              </div>
            </div>

          </div>

          {/* Bottom Bar */}
          <div className="pt-6 border-t border-border/60 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-muted-foreground">
            <p>
              &copy; {new Date().getFullYear()} {SITE_CONFIG.brandName} ({SITE_CONFIG.domain})
            </p>
            <p className="max-w-md text-center md:text-right leading-relaxed text-muted-foreground/70">
              Dreamzinc adalah jasa bimbingan belajar dan asistensi teknis untuk tugas akhir mahasiswa.
            </p>
            <button
              onClick={scrollToTop}
              className="p-1.5 rounded border border-border hover:border-foreground/40 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              aria-label="Back to top"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>

        </div>
      </footer>

      {/* Floating WA — minimal, no neon glow */}
      <a
        href={defaultWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-foreground text-background hover:scale-105 active:scale-95 transition-all cursor-pointer"
        aria-label="Chat WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </>
  );
}
