"use client";

import React, { useState } from "react";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/constants";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: "Kodenya orisinal? Aman dari plagiarisme?",
      answer: "100% orisinal. Setiap proyek kami buat dari nol sesuai judul dan kebutuhan skripsimu. Aman saat dicek kesamaan kode maupun cek plagiat laporan.",
    },
    {
      question: "Kalau dosen minta revisi gimana?",
      answer: "Tenang, ada garansi 3 kali revisi gratis. Lebih dari itu, biaya menyesuaikan tingkat kesulitan tambahan.",
    },
    {
      question: "Aku diajarin cara jalanin programnya nggak?",
      answer: "Pasti! Kamu dapat panduan lengkap + sesi bimbingan 1-on-1 supaya paham alur programnya dan siap jawab pertanyaan dosen saat sidang.",
    },
    {
      question: "Sistem pembayarannya gimana?",
      answer: "DP 50% dulu untuk mulai. Sebelum lunas, kami kasih lihat demo hasilnya dulu. Kalau sudah oke, baru bayar sisanya. Jadi kamu nggak rugi.",
    },
    {
      question: "Data dan identitasku aman?",
      answer: "Dijamin rahasia 100%. Nama, kampus, judul skripsi, dan semua datamu nggak akan dibagikan atau dijual ke siapa pun.",
    },
  ];

  const handleToggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  const waFaqUrl = getWhatsAppUrl(
    "Halo Dreamzinc! Saya membaca FAQ di website dan ada hal spesifik yang ingin saya tanyakan mengenai proyek skripsi saya."
  );

  return (
    <section id="faq" className="px-4 sm:px-6 py-20 border-b border-border/70 scroll-mt-14">
      <div className="mx-auto max-w-3xl">

        {/* Section Header */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-2 font-mono text-xs text-muted-foreground uppercase">
            <span>[05]</span>
            <span className="text-border">/</span>
            <span>FAQ</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
            Pertanyaan Umum
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-muted-foreground max-w-xl">
            Jawaban singkat soal alur kerja, garansi, dan keamanan data.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-2">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className={`rounded-md border transition-colors ${
                  isOpen ? "border-foreground/30 bg-card" : "border-border hover:border-foreground/20"
                }`}
              >
                <button
                  onClick={() => handleToggle(idx)}
                  className="flex w-full items-center justify-between p-4 sm:p-5 text-left gap-4 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-xs sm:text-sm font-medium text-foreground leading-snug">
                    {faq.question}
                  </span>
                  <span
                    className={`shrink-0 transition-transform duration-200 text-muted-foreground ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-200 ${
                    isOpen ? "max-h-[300px] border-t border-border/50" : "max-h-0"
                  }`}
                >
                  <div className="p-4 sm:p-5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Link */}
        <div className="mt-8 text-center">
          <a
            href={waFaqUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
          >
            <span>Ada pertanyaan lain? Chat kami di WA</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>

      </div>
    </section>
  );
}
