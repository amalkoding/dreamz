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
      question: "Bagaimana cara menentukan harga akhir tugas saya?",
      answer: "Harga akhir ditentukan secara transparan berdasarkan tingkat kesulitan tugas (tingkatan sekolah atau jenjang kuliah S1/S2/S3), batas waktu pengerjaan (deadline ekspres/kilat dikenakan biaya tambahan), jumlah halaman atau butir soal, serta kebutuhan software khusus (seperti coding pemrograman, olah data statistik SPSS/R, atau pembuatan landing page)."
    },
    {
      question: "Apakah pengerjaan coding, desain grafis, dan website juga mendapatkan garansi?",
      answer: "Tentu saja! Seluruh pengerjaan bidang teknis seperti pembuatan program/coding, pembuatan website, desain grafis, hingga pengeditan video memiliki garansi sistem berjalan. Tim ahli kami akan mendampingi Anda hingga file program atau desain dapat berjalan dengan baik dan sesuai dengan brief instruksi awal Anda."
    },
    {
      question: "Berapa lama waktu pengerjaan tugas akhir (Skripsi/Tesis/Disertasi)?",
      answer: "Pengerjaan tugas akhir skala besar umumnya berkisar antara 1 s.d 6 bulan. Proses pengerjaan kami lakukan secara modular (per Bab) sehingga Anda memiliki waktu luang untuk mempelajari materi pengerjaan, mengajukannya ke dosen pembimbing, serta meminta revisi berkala jika diperlukan."
    },
    {
      question: "Apakah hasil pengerjaan makalah/skripsi orisinal dan bebas plagiasi?",
      answer: "100% Orisinal. Kami sangat menjaga integritas akademis Anda. Setiap makalah, esai, proposal, dan tugas akhir ditulis dari nol oleh tim ahli penulisan kami. Kami juga menyertakan bukti cek Turnitin resmi gratis dan melakukan parafrase manual tepercaya untuk memastikan kemiripan di bawah batas toleransi kampus Anda."
    },
    {
      question: "Apakah kerahasiaan identitas dan data pribadi saya terjamin?",
      answer: "Keamanan privasi Anda adalah komitmen mutlak kami. Seluruh berkas tugas, draf hasil pengerjaan, data diri pribadi, institusi pendidikan, hingga histori chat WhatsApp Anda dengan admin dijamin 100% aman, rahasia, dan akan dihapus dari basis data kami setelah transaksi dinyatakan selesai."
    },
    {
      question: "Bagaimana sistem pembayaran yang berlaku di Dreamzinc?",
      answer: "Kami memberlakukan sistem DP (Down Payment) sebesar 50% di awal sebagai komitmen pemesanan untuk memulai pengerjaan oleh tim ahli. Setelah tugas selesai, kami akan mengirimkan cuplikan (screenshot/video/bukti) hasil pengerjaan. Setelah Anda melakukan pelunasan sisa biaya, seluruh file pengerjaan final akan dikirimkan seketika."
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
