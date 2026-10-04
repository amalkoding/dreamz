"use client";

import React from "react";

interface Testimonial {
  name: string;
  major: string;
  campus: string;
  projectTopic: string;
  content: string;
  tag: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: "D.A.P",
    major: "Teknik Informatika",
    campus: "Universitas Negeri di Bandung",
    projectTopic: "Web Monitoring IoT ESP32 & MQTT",
    content:
      "Hardware ESP32 awalnya sering putus koneksi dan database berantakan. Dibantu Dreamzinc, kodenya dirapikan total, plus diajarin cara jelasin flow datanya saat sidang. Hasilnya dapat nilai A.",
    tag: "ACC NILAI A",
  },
  {
    name: "N.S.K",
    major: "Sistem Informasi",
    campus: "Universitas Swasta di Jakarta",
    projectTopic: "Sistem Rekomendasi Collaborative Filtering",
    content:
      "Laporan Bab 4 saya yang awalnya acak-acakan dibantu diperbaiki biar datanya valid. Waktu dosen minta revisi, langsung dibantu fix di hari yang sama.",
    tag: "REVISI KILAT",
  },
  {
    name: "R.H",
    major: "Teknik Komputer",
    campus: "Institut Teknologi di Surabaya",
    projectTopic: "Computer Vision YOLOv8 Deteksi Cacat PCB",
    content:
      "Bukan sekadar dibuatin terus ditinggal. Ada sesi latihan tanya-jawab sebelum sidang. Jadi saya beneran paham alur programnya saat ditanya penguji.",
    tag: "SIMULASI SIDANG",
  },
  {
    name: "K.J",
    major: "Ilmu Komputer",
    campus: "Universitas Negeri di Yogyakarta",
    projectTopic: "Aplikasi Microservices & Docker",
    content:
      "Prosesnya transparan. Bayar DP bertahap, ada live demo sebelum serah terima. Kodenya rapi dan dosen pembimbing langsung ACC.",
    tag: "CLEAN CODE",
  },
];

export default function Testimonials() {
  return (
    <section id="testimoni" className="px-4 sm:px-6 py-20 border-b border-border/70 scroll-mt-14">
      <div className="mx-auto max-w-5xl">
        
        {/* Section Header */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-2 font-mono text-xs text-muted-foreground uppercase">
            <span>[04]</span>
            <span className="text-border">/</span>
            <span>Kata Mereka</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
            Apa Kata Klien Kami?
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-muted-foreground max-w-xl">
            Cerita langsung dari mahasiswa yang sudah selesai proyek bareng Dreamzinc.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TESTIMONIALS.map((item, idx) => (
            <div
              key={idx}
              className="rounded-md border border-border bg-card p-5 sm:p-6 flex flex-col justify-between hover:border-foreground/40 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-border/60 mb-4">
                  <span className="font-mono text-[10px] text-muted-foreground">
                    REF.0{idx + 1}
                  </span>
                  <span className="font-mono text-[10px] font-semibold text-foreground border border-border px-1.5 py-0.2 rounded">
                    {item.tag}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-normal mb-6">
                  &ldquo;{item.content}&rdquo;
                </p>
              </div>

              <div className="pt-3 border-t border-border/50 flex items-center justify-between gap-3 text-xs">
                <div>
                  <div className="font-semibold text-foreground">{item.name}</div>
                  <div className="text-[11px] text-muted-foreground">{item.major} • {item.campus}</div>
                </div>

                <span className="font-mono text-[10px] text-muted-foreground hidden sm:block text-right">
                  {item.projectTopic}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
