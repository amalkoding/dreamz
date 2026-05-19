"use client";

import React from "react";
import {
  MessageSquare,
  ArrowRight,
  Star,
  Clock,
  Users
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex min-h-[95vh] items-center justify-center overflow-hidden px-6 py-28 bg-gradient-to-b from-background to-secondary/20 transition-colors">
      
      {/* Background Mesh Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[55vw] h-[55vw] rounded-full bg-primary/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[55vw] h-[55vw] rounded-full bg-accent/10 blur-[130px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-4xl text-center space-y-8 md:space-y-10">
        
        {/* Academic Tag */}
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
          <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
          Partner Akademik Tepercaya & Profesional
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1] max-w-3xl mx-auto">
          Stuck di Tugas Kuliah, Magang, atau{" "}
          <span className="bg-gradient-to-r from-primary to-accent-foreground bg-clip-text text-transparent">
            Tugas Akhir?
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto max-w-xl text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed font-semibold">
          100+ mahasiswa terbantu. Harga bersahabat mulai dari <span className="font-extrabold text-foreground">Rp190.000</span>. Bisa nego & bayar bertahap!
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
              <div className="text-sm font-extrabold text-foreground">100+ Mahasiswa</div>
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
