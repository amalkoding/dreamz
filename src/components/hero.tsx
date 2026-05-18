"use client";

import React from "react";
import {
  MessageSquare,
  ArrowRight,
  Star,
  Clock,
  Users,
  CheckCircle2,
  ShieldCheck,
  Code,
  BarChart3,
  Presentation,
  Languages,
  Laptop
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex min-h-[95vh] items-center justify-center overflow-hidden px-6 py-28 bg-gradient-to-b from-background to-secondary/20 transition-colors">
      
      {/* Background Mesh Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[55vw] h-[55vw] rounded-full bg-primary/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[55vw] h-[55vw] rounded-full bg-accent/10 blur-[130px] pointer-events-none" />

      {/* 7 FLOATING GLASSMORPHIC CARDS (Visible on Desktop lg/xl screens) */}
      
      {/* Card 1: Top-Left (Skripsi) */}
      <div className="absolute left-[4%] top-[18%] hidden lg:flex items-center gap-3 p-3.5 rounded-2xl border border-border/85 bg-card/65 backdrop-blur-md shadow-lg animate-float-slow select-none max-w-[220px] transition-all duration-300">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="h-5 w-5" />
        </span>
        <div>
          <div className="text-[11px] font-extrabold text-foreground leading-tight">Skripsi S1 Lengkap</div>
          <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold mt-0.5">Bab 1–5: Selesai! ✨</div>
        </div>
      </div>

      {/* Card 2: Top-Right (Turnitin) */}
      <div className="absolute right-[5%] top-[18%] hidden lg:flex items-center gap-3 p-3.5 rounded-2xl border border-border/85 bg-card/65 backdrop-blur-md shadow-lg animate-float-delay select-none max-w-[230px] transition-all duration-300">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <ShieldCheck className="h-5 w-5" />
        </span>
        <div>
          <div className="text-[11px] font-extrabold text-foreground leading-tight">Cek Plagiasi Turnitin</div>
          <div className="text-[10px] text-primary font-bold mt-0.5">Similarity: 8% (Aman ✅)</div>
        </div>
      </div>

      {/* Card 3: Middle-Left (Coding) */}
      <div className="absolute left-[2%] top-[45%] hidden lg:flex items-center gap-3 p-3.5 rounded-2xl border border-border/85 bg-card/65 backdrop-blur-md shadow-lg animate-float-delay select-none max-w-[220px] transition-all duration-300">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
          <Code className="h-5 w-5" />
        </span>
        <div>
          <div className="text-[11px] font-extrabold text-foreground leading-tight">Pemrograman & Web</div>
          <div className="text-[10px] text-amber-500 font-bold mt-0.5">Build: Success (0.2s) 🚀</div>
        </div>
      </div>

      {/* Card 4: Middle-Right (Olah Data) */}
      <div className="absolute right-[3%] top-[45%] hidden lg:flex items-center gap-3 p-3.5 rounded-2xl border border-border/85 bg-card/65 backdrop-blur-md shadow-lg animate-float-slow select-none max-w-[210px] transition-all duration-300">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <BarChart3 className="h-5 w-5" />
        </span>
        <div>
          <div className="text-[11px] font-extrabold text-foreground leading-tight">Olah Data & SPSS</div>
          <div className="text-[10px] text-primary font-bold mt-0.5">Analisis: Teruji! 📊</div>
        </div>
      </div>

      {/* Card 5: Bottom-Left (PPT Presentasi) */}
      <div className="absolute left-[5%] bottom-[20%] hidden lg:flex items-center gap-3 p-3.5 rounded-2xl border border-border/85 bg-card/65 backdrop-blur-md shadow-lg animate-float-slow select-none max-w-[230px] transition-all duration-300">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
          <Presentation className="h-5 w-5" />
        </span>
        <div>
          <div className="text-[11px] font-extrabold text-foreground leading-tight">PPT Sidang Premium</div>
          <div className="text-[10px] text-accent-foreground font-bold mt-0.5">Slide: Siap Presentasi 🎥</div>
        </div>
      </div>

      {/* Card 6: Bottom-Right (Translation) */}
      <div className="absolute right-[6%] bottom-[20%] hidden lg:flex items-center gap-3 p-3.5 rounded-2xl border border-border/85 bg-card/65 backdrop-blur-md shadow-lg animate-float-delay select-none max-w-[240px] transition-all duration-300">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-pink-500/10 text-pink-600 dark:text-pink-400">
          <Languages className="h-5 w-5" />
        </span>
        <div>
          <div className="text-[11px] font-extrabold text-foreground leading-tight">Translate & Bahasa</div>
          <div className="text-[10px] text-pink-600 dark:text-pink-400 font-bold mt-0.5">Abstrak: Indo ➜ Inggris 🌐</div>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center space-y-8 md:space-y-10">
        
        {/* Academic Tag */}
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
          <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
          Partner Akademik Tepercaya & Profesional
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1] max-w-3xl mx-auto">
          Stuck di Tugas atau{" "}
          <span className="bg-gradient-to-r from-primary to-accent-foreground bg-clip-text text-transparent">
            Skripsi?
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto max-w-xl text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed font-semibold">
          500+ mahasiswa terbantu. Cepat, aman, mulai dari <span className="font-extrabold text-foreground">Rp25.000</span>.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center max-w-md mx-auto">
          <a
            href="https://wa.me/6287847290212"
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl bg-primary px-8 py-4 text-base font-bold text-primary-foreground shadow-lg shadow-primary/20 hover:opacity-90 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 cursor-pointer"
          >
            <MessageSquare className="h-5 w-5" />
            Chat WhatsApp
          </a>
          <a
            href="#harga"
            className="flex w-full sm:w-auto items-center justify-center gap-1.5 rounded-2xl border-2 border-border bg-card/50 px-8 py-4 text-base font-bold text-foreground backdrop-blur hover:bg-secondary/50 active:bg-secondary/75 transition-all duration-350 cursor-pointer"
          >
            Lihat Harga
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-border/60 max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-3 px-4 py-3 rounded-2xl bg-card/40 border border-border/40 backdrop-blur-sm shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Users className="h-5 w-5" />
            </div>
            <div className="text-left">
              <div className="text-sm font-extrabold text-foreground">500+ Mahasiswa</div>
              <div className="text-xs text-muted-foreground">Telah Terbantu</div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 px-4 py-3 rounded-2xl bg-card/40 border border-border/40 backdrop-blur-sm shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
              <Star className="h-5 w-5 fill-current" />
            </div>
            <div className="text-left">
              <div className="text-sm font-extrabold text-foreground">4.9/5 Rating</div>
              <div className="text-xs text-muted-foreground">Kepuasan Klien</div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 px-4 py-3 rounded-2xl bg-card/40 border border-border/40 backdrop-blur-sm shadow-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
              <Clock className="h-5 w-5" />
            </div>
            <div className="text-left">
              <div className="text-sm font-extrabold text-foreground">Respon 24 Jam</div>
              <div className="text-xs text-muted-foreground">Cepat & Siap Sedia</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
