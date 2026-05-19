"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: "Bagaimana cara menentukan harga akhir layanan saya?",
      answer: "Harga akhir ditentukan secara transparan berdasarkan jenis paket atau layanan yang dipilih (Tugas Kuliah, Magang/KP, atau Tugas Akhir), tingkat kompleksitas teknis (seperti pembuatan program website, prototype IoT, aplikasi mobile, desain PCB, atau casing 3D), serta batas waktu pengerjaan."
    },
    {
      question: "Apakah pembuatan website, aplikasi mobile, dan prototype IoT memiliki garansi?",
      answer: "Tentu saja! Seluruh proyek teknis seperti pembuatan website/dashboard, aplikasi Android/iOS, prototype IoT lengkap beserta firmware, desain PCB, hingga desain casing 3D mendapatkan garansi sistem berjalan. Tim kami akan mendampingi Anda sampai sistem berjalan dengan baik sesuai spesifikasi yang disepakati."
    },
    {
      question: "Berapa lama estimasi waktu pengerjaan untuk setiap paket?",
      answer: "Estimasi waktu pengerjaan disesuaikan dengan skala paket: Paket Tugas Kuliah berkisar antara 3–7 hari, Paket Magang / KP berkisar antara 1–2 minggu, dan Paket Tugas Akhir / Skripsi berkisar antara 3–5 minggu."
    },
    {
      question: "Apakah laporan tugas akhir dan proposal bebas dari plagiasi?",
      answer: "100% Orisinal. Kami menjaga integritas akademis Anda. Setiap pembuatan laporan Magang/KP, proposal, maupun laporan akhir ditulis dari nol oleh tim kami. Kami juga melengkapi pengerjaan dengan pengecekan plagiasi Turnitin untuk memastikan hasil pengerjaan aman."
    },
    {
      question: "Apakah kerahasiaan identitas proyek saya terjamin?",
      answer: "Keamanan privasi Anda adalah prioritas kami. Seluruh detail proyek, identitas pribadi, file draf pengerjaan, hingga histori chat WhatsApp Anda dengan admin dijamin 100% aman, rahasia, dan tidak akan disebarluaskan."
    },
    {
      question: "Bagaimana sistem pembayaran yang berlaku di Dreamzinc?",
      answer: "Kami memberlakukan sistem DP (Down Payment) sebesar 50% di awal sebagai komitmen pemesanan untuk memulai pengerjaan. Setelah proyek selesai, kami akan mengirimkan bukti hasil pengerjaan (video demo/tangkapan layar/draf). Setelah Anda melakukan pelunasan sisa biaya, seluruh file final, laporan, dan source code akan langsung dikirimkan."
    }
  ];

  const handleToggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="px-6 py-24 bg-background transition-colors scroll-mt-16">
      <div className="mx-auto max-w-4xl">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs uppercase tracking-widest text-primary font-bold">Pertanyaan Umum</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            FAQ & Kebijakan Layanan
          </h3>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Menjawab keraguan Anda. Temukan informasi lengkap mengenai alur pengerjaan, garansi revisi, jaminan plagiarisme, dan sistem pembayaran kami.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4 max-w-3xl mx-auto">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-border bg-card/30 overflow-hidden transition-all duration-300"
              >
                {/* Trigger Header Button */}
                <button
                  onClick={() => handleToggle(idx)}
                  className="flex w-full items-center justify-between p-6 text-left font-bold text-foreground hover:text-primary transition-colors cursor-pointer gap-4"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base">{faq.question}</span>
                  <span
                    className={`inline-flex shrink-0 p-1.5 rounded-lg bg-card border border-border text-muted-foreground transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-primary border-primary/20" : ""
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>

                {/* Collapsible Content */}
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? "max-h-[300px] border-t border-border/50" : "max-h-0"
                  }`}
                >
                  <div className="p-6 text-xs sm:text-sm text-muted-foreground leading-relaxed font-semibold bg-card/20">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
