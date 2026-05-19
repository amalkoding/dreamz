"use client";

import React from "react";
import { Check, MessageSquare, Clock } from "lucide-react";

interface PricingPlan {
  name: string;
  price: string;
  duration: string;
  desc: string;
  features: string[];
  isPopular: boolean;
  buttonText: string;
}

export default function Pricing() {
  const plans: PricingPlan[] = [
    {
      name: "Paket Tugas Kuliah",
      price: "Mulai dari Rp 450.000",
      duration: "3 – 7 hari",
      desc: "Untuk tugas biasa / tengah semester",
      features: [
        "Website sederhana / Dashboard",
        "IoT sederhana",
        "Laporan sederhana",
        "Desain PCB / Skematik",
        "Desain 2D",
        "Game sederhana (jika ada)"
      ],
      isPopular: false,
      buttonText: "Pesan Paket Tugas Kuliah"
    },
    {
      name: "Paket Magang / KP",
      price: "Mulai dari Rp 890.000",
      duration: "1 – 2 minggu",
      desc: "Khusus Laporan Kerja Praktek / Magang",
      features: [
        "Laporan KP / Magang lengkap",
        "Website atau Dashboard",
        "Prototype IoT sederhana (jika ada)",
        "Desain 2D / 3D (opsional)",
        "PPT Presentasi"
      ],
      isPopular: false,
      buttonText: "Pesan Paket Magang / KP"
    },
    {
      name: "Paket Tugas Akhir",
      price: "Mulai dari Rp 2,2 Juta",
      duration: "3 – 5 minggu",
      desc: "Paling Lengkap untuk Tugas Akhir / Skripsi",
      features: [
        "Alat IoT / Prototype lengkap",
        "Website / Dashboard Realtime",
        "Laporan Akhir / Skripsi Full (Bab 1-5)",
        "Desain PCB + Skematik",
        "Desain 3D / Casing",
        "PPT Sidang + Pendampingan"
      ],
      isPopular: true,
      buttonText: "Pesan Paket Tugas Akhir"
    }
  ];

  return (
    <section id="harga" className="px-6 py-24 bg-secondary/15 transition-colors scroll-mt-16">
      <div className="mx-auto max-w-6xl">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs uppercase tracking-widest text-primary font-bold">Investasi Akademik</h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">
            Paket Pembelajaran & Tugas
          </h3>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Pilih kategori paket yang sesuai dengan kebutuhan akademik Anda. Kami menawarkan opsi pembayaran bertahap (cicilan) dan pengerjaan parsial agar tetap bersahabat dengan kantong mahasiswa.
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`relative flex flex-col justify-between p-8 rounded-3xl transition-all duration-350 ${
                plan.isPopular
                  ? "bg-card ring-2 ring-primary shadow-2xl scale-105 z-10 md:-translate-y-2"
                  : "bg-card/60 border border-border/80 hover:shadow-xl"
              }`}
            >
              {/* Popular Badge */}
              {plan.isPopular && (
                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2">
                  <span className="inline-flex rounded-full bg-accent px-4 py-1 text-xs font-bold text-accent-foreground shadow-md shadow-accent/15">
                    POPULER
                  </span>
                </div>
              )}

              {/* Title & Price */}
              <div className="space-y-4">
                <div>
                  <h4 className="text-xl font-bold text-foreground">{plan.name}</h4>
                  <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">{plan.desc}</p>
                </div>
                <div className="flex flex-col gap-2.5 py-4 border-y border-border/50">
                  <span className="text-2xl sm:text-3xl font-extrabold text-primary">
                    {plan.price}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-semibold">
                    <Clock className="h-3.5 w-3.5 text-primary" />
                    <span>Pengerjaan: {plan.duration}</span>
                  </div>
                </div>

                {/* Features List */}
                <ul className="space-y-3.5 pt-2">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3 text-xs sm:text-sm text-foreground/90">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span className="leading-tight font-semibold">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Action button */}
              <div className="mt-8 pt-6 border-t border-border/40">
                <a
                  href={`https://wa.me/6287847290212?text=Halo%20Dreamzinc%21%20Saya%20tertarik%20dengan%20${encodeURIComponent(plan.name)}%20%28${encodeURIComponent(plan.price)}%29.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 px-4 text-sm font-bold shadow transition-all duration-300 ${
                    plan.isPopular
                      ? "bg-primary hover:opacity-90 text-primary-foreground shadow-md shadow-primary/20 cursor-pointer"
                      : "border border-border bg-card/50 hover:bg-secondary/50 text-foreground cursor-pointer"
                  }`}
                >
                  <MessageSquare className="h-4 w-4" />
                  Hubungi Admin
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Budget-Friendly Info Panel */}
        <div className="mt-16 p-6 sm:p-8 rounded-3xl border border-amber-500/20 bg-amber-500/5 max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h4 className="text-lg font-bold text-foreground flex items-center justify-center md:justify-start gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500 text-sm font-extrabold">💡</span>
              Kantong Tipis? Jangan Khawatir!
            </h4>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-2xl font-medium">
              Kami paham budget mahasiswa sangat terbatas. Di Dreamzinc, kamu bisa <strong>nego harga</strong> sesuai dengan kemampuan budget kamu, memilih <strong>sistem cicilan/bayar bertahap per bab atau per fitur</strong>, atau hanya memesan bagian tertentu saja (misal: hanya programnya saja, skematik saja, atau bab tertentu saja).
            </p>
          </div>
          <a
            href="https://wa.me/6287847290212?text=Halo%20Dreamzinc%21%20Saya%20mau%20konsultasi%20tugas%20dengan%20budget%20terbatas%20%28bisa%20nego/cicil%29."
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-600 px-6 py-3.5 text-xs sm:text-sm font-bold text-white shadow-md active:scale-98 transition-all duration-300"
          >
            Konsultasikan Budget Kamu
          </a>
        </div>

      </div>
    </section>
  );
}

