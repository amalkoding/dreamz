"use client";

import React from "react";
import { ArrowRight, ShieldCheck, Terminal, ArrowUpRight } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/constants";

export default function Hero() {
  const techStack = [
    "Next.js",
    "React",
    "Laravel",
    "Python",
    "Tailwind",
    "C++ / Arduino",
    "MySQL",
    "IoT / ESP32",
  ];

  const waHeroUrl = getWhatsAppUrl(
    "Halo Dreamzinc! Saya mahasiswa Teknik/Informatika dan ingin konsultasi mengenai scope proyek skripsi/tugas akhir saya."
  );

  return (
    <section className="relative px-4 sm:px-6 pt-16 pb-20 md:pt-24 md:pb-28 border-b border-border/70">
      <div className="mx-auto max-w-5xl">

        {/* Monospaced Meta Header */}
        <div className="flex items-center gap-2 mb-6">
          <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-wider">
            [Jasa Skripsi & Tugas Akhir]
          </span>
          <span className="text-border">/</span>
          <span className="font-mono text-[11px] text-foreground font-medium">
            Khusus Anak IT
          </span>
        </div>

        {/* Main Headline - Sharp, Editorial, High Contrast */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-foreground leading-[1.12] max-w-4xl">
          Skripsi IT kamu, kami bantu kerjakan sampai ACC.
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed font-normal">
          Dari bikin program, rakit hardware IoT, sampai bantu nulis laporan dan latihan sidang — semua kami dampingi.
        </p>

        {/* Guarantee Callout (Flat, Crisp, Minimalist) */}
        <div className="mt-8 rounded-lg border border-border bg-card p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 max-w-3xl">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded border border-border bg-secondary text-foreground">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-semibold uppercase text-foreground">
                  Garansi Revisi 3x Gratis
                </span>
                <span className="rounded bg-secondary px-1.5 py-0.2 font-mono text-[10px] text-muted-foreground">
                  INCLUDED
                </span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground leading-normal">
                3 kali revisi gratis. Lebih dari itu? Biaya menyesuaikan tingkat kesulitan tambahan.
              </p>
            </div>
          </div>
          <span className="font-mono text-[11px] text-muted-foreground shrink-0 hidden md:block">
            SLOT: AKTIF
          </span>
        </div>

        {/* CTAs */}
        <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-md">
          <a
            href="#kalkulator"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-foreground text-background hover:bg-foreground/90 px-5 py-2.5 text-xs sm:text-sm font-semibold tracking-tight transition-all"
          >
            <span>Hitung Estimasi Biaya</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>

          <a
            href={waHeroUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-background hover:bg-secondary/40 text-foreground px-5 py-2.5 text-xs sm:text-sm font-medium transition-all"
          >
            <span>Konsultasi Scope WA</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
          </a>
        </div>

        {/* Tech Stack Strip */}
        <div className="mt-14 pt-8 border-t border-border/60">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
            <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-wider shrink-0 flex items-center gap-1.5">
              <Terminal className="h-3 w-3" />
              Stack Utama:
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-border bg-secondary/30 px-2.5 py-1 font-mono text-[11px] text-foreground/80 hover:text-foreground hover:border-foreground/30 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Metrics Bar */}
        <div className="mt-8 grid grid-cols-3 gap-4 max-w-xl">
          <div className="border-l border-border pl-3">
            <div className="font-mono text-base sm:text-lg font-bold text-foreground">150+</div>
            <div className="text-[11px] text-muted-foreground">Proyek Selesai</div>
          </div>
          <div className="border-l border-border pl-3">
            <div className="font-mono text-base sm:text-lg font-bold text-foreground">4.9/5.0</div>
            <div className="text-[11px] text-muted-foreground">Rating Klien</div>
          </div>
          <div className="border-l border-border pl-3">
            <div className="font-mono text-base sm:text-lg font-bold text-foreground">3x</div>
            <div className="text-[11px] text-muted-foreground">Revisi Gratis</div>
          </div>
        </div>

      </div>
    </section>
  );
}
