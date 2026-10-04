"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/constants";

export default function Workflow() {
  const steps = [
    {
      step: "01",
      code: "PHASE_BRIEFING",
      title: "Konsultasi Gratis",
      desc: "Ceritakan judul & kebutuhan skripsimu. Kami bantu tentukan rencana kerja yang pas.",
      deliverables: ["Diskusi kebutuhan proyek", "Pilihan teknologi yang cocok", "Estimasi waktu & biaya"],
    },
    {
      step: "02",
      code: "PHASE_MILESTONE",
      title: "Deal & Bayar DP",
      desc: "Sepakat? Bayar DP 50% dulu, sisanya setelah proyek jadi. Transparan, tanpa biaya tersembunyi.",
      deliverables: ["Rincian pekerjaan tertulis", "DP 50% untuk mulai", "Data kamu dijamin rahasia"],
    },
    {
      step: "03",
      code: "PHASE_BUILD_DEMO",
      title: "Pengerjaan & Update Progres",
      desc: "Kami kerjakan programnya, lalu kasih lihat hasilnya lewat live demo atau video sebelum kamu bayar lunas.",
      deliverables: ["Kode rapi & terstruktur", "Live demo / video progres", "Review bareng sebelum lunas"],
    },
    {
      step: "04",
      code: "PHASE_HANDOVER",
      title: "Serah Terima & Garansi",
      desc: "Puas dengan hasilnya? Lunas, lalu terima semua file proyek. Revisi dosen? Kami bantu sampai ACC.",
      deliverables: ["Semua source code + panduan", "Diajarin biar paham saat sidang", "Garansi 3x revisi gratis"],
    },
  ];

  const waWorkflowUrl = getWhatsAppUrl(
    "Halo Dreamzinc! Saya ingin memulai alur konsultasi dan briefing proyek tugas akhir/skripsi saya."
  );

  return (
    <section id="workflow" className="px-4 sm:px-6 py-20 border-b border-border/70 scroll-mt-14">
      <div className="mx-auto max-w-5xl">
        
        {/* Section Header */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-2 font-mono text-xs text-muted-foreground uppercase">
            <span>[01]</span>
            <span className="text-border">/</span>
            <span>Cara Kerja</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
            Gimana Prosesnya?
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-muted-foreground max-w-xl">
            4 langkah simpel dari konsultasi sampai skripsimu ACC sidang.
          </p>
        </div>

        {/* 4 Steps Grid (Hairline borders, no neon slop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((item, idx) => (
            <div
              key={idx}
              className="rounded-md border border-border bg-card p-5 flex flex-col justify-between hover:border-foreground/40 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-border/60 mb-4">
                  <span className="font-mono text-xs font-bold text-foreground">
                    {item.step}
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground">
                    {item.code}
                  </span>
                </div>

                <h3 className="text-sm font-semibold text-foreground mb-2 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                  {item.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-border/50 space-y-1">
                {item.deliverables.map((d, dIdx) => (
                  <div key={dIdx} className="flex items-start gap-1.5 text-[11px] text-muted-foreground">
                    <span className="font-mono text-foreground/40">›</span>
                    <span className="leading-tight">{d}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Flat Bottom Prompt */}
        <div className="mt-8 rounded-md border border-border bg-secondary/30 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-0.5">
            <span className="text-xs font-semibold text-foreground">
              Sudah punya judul atau arahan dari dosen?
            </span>
            <p className="text-xs text-muted-foreground">
              Kirim aja draf atau catatanmu, kami cek dan kasih saran gratis.
            </p>
          </div>
          <a
            href={waWorkflowUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md bg-foreground text-background hover:bg-foreground/90 px-4 py-2 text-xs font-semibold tracking-tight transition-all shrink-0"
          >
            <span>Konsultasi Sekarang</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
}
