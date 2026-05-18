"use client";

import React, { useState } from "react";
import {
  Search,
  FileText,
  GraduationCap,
  BookOpen,
  Code,
  Palette,
  Video,
  BarChart3,
  Presentation,
  Brain,
  Languages,
  BookMarked,
  RefreshCw,
  ClipboardCheck,
  Laptop,
  FileCode,
  MessageSquare,
  AlertTriangle,
  Layers,
  Clock,
  Coins
} from "lucide-react";

interface ServiceItem {
  no: number;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  price: string;
  time: string;
}

export default function Services() {
  const [searchQuery, setSearchQuery] = useState("");

  const services: ServiceItem[] = [
    {
      no: 1,
      icon: FileText,
      title: "Tugas Makalah/Essay",
      price: "Mulai dari Rp 50.000",
      time: "1–3 hari"
    },
    {
      no: 2,
      icon: GraduationCap,
      title: "Skripsi/Tesis/Disertasi",
      price: "Mulai dari Rp 1.500.000",
      time: "1–6 bulan"
    },
    {
      no: 3,
      icon: BookOpen,
      title: "PR & Tugas Harian",
      price: "Mulai dari Rp 25.000",
      time: "1–2 hari"
    },
    {
      no: 4,
      icon: Code,
      title: "Pemrograman & Coding",
      price: "Mulai dari Rp 100.000",
      time: "2–7 hari"
    },
    {
      no: 5,
      icon: Palette,
      title: "Desain Grafis",
      price: "Mulai dari Rp 50.000",
      time: "1–3 hari"
    },
    {
      no: 6,
      icon: Video,
      title: "Edit Video",
      price: "Mulai dari Rp 100.000",
      time: "2–5 hari"
    },
    {
      no: 7,
      icon: BarChart3,
      title: "Olah Data & Statistik",
      price: "Mulai dari Rp 150.000",
      time: "2–5 hari"
    },
    {
      no: 8,
      icon: Presentation,
      title: "PPT/Presentasi",
      price: "Mulai dari Rp 50.000",
      time: "1–2 hari"
    },
    {
      no: 9,
      icon: Brain,
      title: "Ujian Online (UTS/UAS)",
      price: "Mulai dari Rp 100.000",
      time: "Sesuai jadwal ujian"
    },
    {
      no: 10,
      icon: Languages,
      title: "Translate/Bahasa Asing",
      price: "Mulai dari Rp 50.000",
      time: "1–3 hari"
    },
    {
      no: 11,
      icon: BookMarked,
      title: "Jurnal Review & Ringkasan",
      price: "Mulai dari Rp 75.000",
      time: "2–4 hari"
    },
    {
      no: 12,
      icon: RefreshCw,
      title: "Paraphrase/Turnitin",
      price: "Mulai dari Rp 30.000",
      time: "1–2 hari"
    },
    {
      no: 13,
      icon: ClipboardCheck,
      title: "Proposal & Laporan Magang/KKN",
      price: "Mulai dari Rp 200.000",
      time: "3–7 hari"
    },
    {
      no: 14,
      icon: Laptop,
      title: "Akun E-Learning (SPADA, LMS)",
      price: "Mulai dari Rp 50.000",
      time: "1–7 hari"
    },
    {
      no: 15,
      icon: FileCode,
      title: "Website/Landing Page",
      price: "Mulai dari Rp 300.000",
      time: "3–14 hari"
    }
  ];

  const filteredServices = services.filter((service) =>
    service.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const priceFactors = [
    {
      icon: Layers,
      title: "Tingkat Kesulitan",
      desc: "Klasifikasi tarif dibedakan berdasarkan jenjang pendidikan (S1 / S2 / S3)."
    },
    {
      icon: Clock,
      title: "Deadline Pengerjaan",
      desc: "Pemesanan dengan durasi waktu mendesak (express) akan disesuaikan dengan biaya ekstra."
    },
    {
      icon: FileText,
      title: "Volume Tugas",
      desc: "Dihitung secara adil berdasarkan total jumlah halaman, baris kode, atau butir soal."
    },
    {
      icon: RefreshCw,
      title: "Ketentuan Revisi",
      desc: "Batas cakupan revisi yang diminta dari draf pengerjaan awal."
    },
    {
      icon: Brain,
      title: "Keahlian Khusus",
      desc: "Kebutuhan atas bahasa asing, olah data statistik rumit, maupun integrasi sistem website kompleks."
    }
  ];

  return (
    <section id="layanan" className="px-6 py-24 bg-background transition-colors scroll-mt-16">
      <div className="mx-auto max-w-7xl">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs uppercase tracking-widest text-primary font-bold">Katalog Layanan</h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">
            Tarif Jasa Joki Akademik
          </h3>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Dapatkan transparansi penuh terkait tarif mulai dari dan estimasi waktu pengerjaan untuk setiap jenis kebutuhan studi Anda.
          </p>
        </div>

        {/* Search Bar Panel */}
        <div className="max-w-md mx-auto mb-10 relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
            <Search className="h-5 w-5" />
          </div>
          <input
            type="text"
            placeholder="Cari jenis layanan joki..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-border bg-card/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300 shadow-sm"
          />
        </div>

        {/* Services Display Panel */}
        {filteredServices.length > 0 ? (
          <div className="rounded-3xl border border-border bg-card/30 overflow-hidden shadow-sm backdrop-blur-sm">
            
            {/* Desktop & Tablet Table (Visible on md and up) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-border/80 bg-secondary/15 text-xs uppercase tracking-wider font-bold text-muted-foreground">
                    <th className="py-5 px-6 w-16 text-center">No</th>
                    <th className="py-5 px-6">Jenis Jasa Joki</th>
                    <th className="py-5 px-6">Tarif Mulai Dari</th>
                    <th className="py-5 px-6">Estimasi Waktu</th>
                    <th className="py-5 px-6 text-center w-36">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40 text-sm font-medium">
                  {filteredServices.map((service) => {
                    const IconComponent = service.icon;
                    return (
                      <tr
                        key={service.no}
                        className="hover:bg-secondary/10 transition-colors duration-200 group"
                      >
                        <td className="py-4 px-6 text-center text-muted-foreground/80 font-bold">
                          {service.no}
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3.5">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:scale-105 transition-transform duration-300">
                              <IconComponent className="h-5 w-5" />
                            </span>
                            <span className="text-foreground font-bold text-base tracking-tight">
                              {service.title}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <span className="inline-flex rounded-xl bg-primary/10 text-primary border border-primary/15 px-3 py-1.5 text-sm font-extrabold shadow-sm">
                            {service.price}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <span className="inline-flex rounded-xl bg-accent text-accent-foreground px-3 py-1.5 text-xs font-bold shadow-sm">
                            {service.time}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-center">
                          <a
                            href={`https://wa.me/6287847290212?text=Halo%20Dreamzinc%21%20Saya%20tertarik%20dengan%20jasa%20${service.title}%20%28Estimasi%20${service.time}%29%20dengan%20kisaran%20harga%20${service.price}.`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-bold text-primary-foreground shadow hover:opacity-90 active:scale-95 transition-all duration-300 cursor-pointer"
                          >
                            <MessageSquare className="h-3.5 w-3.5" />
                            Pesan
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Layout (Cards - Visible below md) */}
            <div className="grid grid-cols-1 divide-y divide-border/40 md:hidden">
              {filteredServices.map((service) => {
                const IconComponent = service.icon;
                return (
                  <div key={service.no} className="p-6 space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                          <IconComponent className="h-5 w-5" />
                        </span>
                        <h4 className="text-base font-extrabold text-foreground tracking-tight">
                          {service.title}
                        </h4>
                      </div>
                      <span className="text-xs font-bold text-muted-foreground/60">
                        #{service.no}
                      </span>
                    </div>

                    {/* Meta badges */}
                    <div className="grid grid-cols-2 gap-3.5 pt-2">
                      <div className="space-y-1">
                        <div className="text-[10px] uppercase font-bold text-muted-foreground/80 tracking-wider">
                          Mulai Dari
                        </div>
                        <div className="inline-block rounded-xl bg-primary/10 text-primary border border-primary/15 px-3 py-1.5 text-xs font-extrabold">
                          {service.price}
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="text-[10px] uppercase font-bold text-muted-foreground/80 tracking-wider">
                          Estimasi Waktu
                        </div>
                        <div className="inline-block rounded-xl bg-accent text-accent-foreground px-3 py-1.5 text-xs font-bold">
                          {service.time}
                        </div>
                      </div>
                    </div>

                    {/* Mobile WA Action */}
                    <div className="pt-4">
                      <a
                        href={`https://wa.me/6287847290212?text=Halo%20Dreamzinc%21%20Saya%20tertarik%20dengan%20jasa%20${service.title}%20%28Estimasi%20${service.time}%29%20dengan%20kisaran%20harga%20${service.price}.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground shadow hover:opacity-90 active:scale-98 transition-all duration-300 cursor-pointer"
                      >
                        <MessageSquare className="h-4 w-4" />
                        Pesan Jasa Joki
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        ) : (
          <div className="text-center py-12 rounded-3xl border border-border bg-card/15 max-w-md mx-auto space-y-3">
            <AlertTriangle className="h-8 w-8 text-amber-500 mx-auto" />
            <h4 className="font-extrabold text-foreground">Layanan tidak ditemukan</h4>
            <p className="text-xs text-muted-foreground">
              Coba gunakan kata kunci pencarian yang lain, atau hubungi kami langsung di WhatsApp.
            </p>
          </div>
        )}

        {/* Pricing Drivers Section */}
        <div className="mt-24 pt-16 border-t border-border/60 max-w-5xl mx-auto space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <Coins className="h-8 w-8 text-primary mx-auto" />
            <h4 className="text-2xl font-extrabold text-foreground tracking-tight">
              Faktor Penentu Tarif Resmi
            </h4>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Penentuan besaran tarif akhir didasarkan secara adil dan transparan pada 5 indikator utama berikut:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {priceFactors.map((factor, idx) => {
              const FactorIcon = factor.icon;
              return (
                <div
                  key={idx}
                  className="flex flex-col p-5 rounded-2xl border border-border bg-card/25 hover:bg-card hover:shadow-md transition-all duration-300"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4">
                    <FactorIcon className="h-5 w-5" />
                  </span>
                  <h5 className="text-sm font-extrabold text-foreground mb-2 leading-tight">
                    {factor.title}
                  </h5>
                  <p className="text-[11px] text-muted-foreground leading-relaxed font-semibold">
                    {factor.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
