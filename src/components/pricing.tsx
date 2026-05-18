"use client";

import React from "react";
import { Check, MessageSquare } from "lucide-react";

interface PricingPlan {
  name: string;
  price: string;
  desc: string;
  features: string[];
  isPopular: boolean;
  buttonText: string;
}

export default function Pricing() {
  const plans: PricingPlan[] = [
    {
      name: "Paket Tugas",
      price: "Mulai dari Rp50.000",
      desc: "Solusi kilat untuk tugas harian, PR, kuis, penyusunan makalah, dan esai akademik.",
      features: [
        "PR & Tugas Harian",
        "Tugas Makalah & Essay Akademis",
        "PPT Presentasi Sidang/Seminar",
        "Estimasi selesai kilat (1–3 hari)",
        "1x garansi revisi minor gratis",
        "Jaminan pengerjaan tepercaya"
      ],
      isPopular: false,
      buttonText: "Pesan Paket Tugas"
    },
    {
      name: "Tugas Akhir",
      price: "Mulai dari Rp1.500.000",
      desc: "Pendampingan & pengerjaan komprehensif Tugas Akhir (Skripsi, Tesis, Disertasi) dari awal sampai lulus.",
      features: [
        "Pengerjaan Skripsi/Tesis/Disertasi",
        "Pengerjaan terstruktur per Bab (Bab 1–5)",
        "Pengecekan Plagiasi Turnitin resmi",
        "Pencarian & Review Jurnal pendukung",
        "Estimasi progres berkala (1–6 bulan)",
        "2x bimbingan & revisi gratis"
      ],
      isPopular: true,
      buttonText: "Pesan Tugas Akhir"
    },
    {
      name: "Paket Teknis & Data",
      price: "Mulai dari Rp100.000",
      desc: "Layanan pengerjaan tugas pemrograman, website, olah data statistik rumit, desain grafis, & editing video.",
      features: [
        "Pemrograman & Coding (Python, Web, C++)",
        "Website & Landing Page kustom",
        "Olah Data & Analisis Statistik (SPSS, R)",
        "Desain Grafis & Edit Video Premium",
        "Estimasi selesai fleksibel (2–14 hari)",
        "Garansi sistem berjalan & revisi"
      ],
      isPopular: false,
      buttonText: "Pesan Paket Teknis"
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
            Pilih kategori paket yang sesuai dengan kebutuhan akademik Anda. Dapatkan penawaran harga terbaik dengan transparansi penuh.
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
                <div className="flex items-baseline gap-1.5 py-4 border-y border-border/50">
                  <span className="text-2xl sm:text-3xl font-extrabold text-primary">
                    {plan.price}
                  </span>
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
                  href={`https://wa.me/6287847290212?text=Halo%20Dreamzinc%21%20Saya%20tertarik%20dengan%20${plan.name}%20untuk%20jasa%20joki%20tugas/skripsi/koding%20saya.`}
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

      </div>
    </section>
  );
}
