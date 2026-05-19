"use client";

import React, { useState } from "react";
import {
  Search,
  Laptop,
  Cpu,
  Smartphone,
  Layers,
  Box,
  ClipboardCheck,
  GraduationCap,
  BookOpen,
  Presentation,
  Gamepad2,
  MessageSquare,
  AlertTriangle,
  Coins,
  FileText,
  Clock,
  RefreshCw,
  Brain
} from "lucide-react";

interface ServiceItem {
  no: number;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  price: string;
}

export default function Services() {
  const [searchQuery, setSearchQuery] = useState("");

  const services: ServiceItem[] = [
    {
      no: 1,
      icon: Laptop,
      title: "Website / Web Dashboard",
      description: "Pembuatan website dan dashboard monitoring",
      price: "Rp 690.000"
    },
    {
      no: 2,
      icon: Cpu,
      title: "Prototype / Alat IoT",
      description: "Pembuatan alat IoT lengkap beserta firmware",
      price: "Rp 950.000"
    },
    {
      no: 3,
      icon: Smartphone,
      title: "Aplikasi Mobile",
      description: "Pembuatan aplikasi Android dan iOS",
      price: "Rp 890.000"
    },
    {
      no: 4,
      icon: Layers,
      title: "Desain PCB & Skematik",
      description: "Desain rangkaian dan layout PCB",
      price: "Rp 350.000"
    },
    {
      no: 5,
      icon: Box,
      title: "Desain 3D / 2D & Casing",
      description: "Desain mekanik dan casing alat",
      price: "Rp 290.000"
    },
    {
      no: 6,
      icon: ClipboardCheck,
      title: "Laporan KP / Magang",
      description: "Pembuatan laporan kerja praktik lengkap",
      price: "Rp 450.000"
    },
    {
      no: 7,
      icon: GraduationCap,
      title: "Laporan Akhir / Skripsi",
      description: "Pembuatan laporan tugas akhir atau skripsi full",
      price: "Rp 750.000"
    },
    {
      no: 8,
      icon: BookOpen,
      title: "Proposal Tugas Akhir",
      description: "Pembuatan proposal skripsi atau tugas akhir",
      price: "Rp 350.000"
    },
    {
      no: 9,
      icon: Presentation,
      title: "PPT Sidang & Presentasi",
      description: "Pembuatan slide presentasi sidang",
      price: "Rp 190.000"
    },
    {
      no: 10,
      icon: Gamepad2,
      title: "Game Sederhana",
      description: "Pembuatan game 2D sederhana",
      price: "Rp 790.000"
    }
  ];

  const filteredServices = services.filter((service) =>
    service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    service.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const priceFactors = [
    {
      icon: Layers,
      title: "Kompleksitas Proyek",
      desc: "Tingkat kesulitan rancangan sistem (website, IoT, mobile) atau kompleksitas desain skematik PCB dan casing 3D."
    },
    {
      icon: Clock,
      title: "Deadline Pengerjaan",
      desc: "Durasi waktu pengerjaan normal sesuai paket (3 hari - 5 minggu). Pengerjaan prioritas/express akan disesuaikan."
    },
    {
      icon: FileText,
      title: "Volume & Fitur",
      desc: "Jumlah fitur/halaman aplikasi, jenis modul sensor hardware yang digunakan, atau volume laporan magang & tugas akhir."
    },
    {
      icon: RefreshCw,
      title: "Batas Revisi",
      desc: "Cakupan dan frekuensi revisi yang dibutuhkan untuk memastikan hasil proyek berjalan dengan sempurna."
    },
    {
      icon: Brain,
      title: "Integrasi Sistem",
      desc: "Kebutuhan integrasi khusus seperti dashboard realtime, komunikasi firmware IoT, maupun mekanik casing."
    }
  ];

  return (
    <section id="layanan" className="px-6 py-24 bg-background transition-colors scroll-mt-16">
      <div className="mx-auto max-w-7xl">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs uppercase tracking-widest text-primary font-bold">Katalog Layanan</h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">
            Tarif Jasa Layanan Akademik
          </h3>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Dapatkan transparansi penuh terkait tarif mulai dari untuk setiap kebutuhan pengerjaan proyek akademik, magang, dan tugas akhir Anda.
          </p>
        </div>

        {/* Search Bar Panel */}
        <div className="max-w-md mx-auto mb-10 relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
            <Search className="h-5 w-5" />
          </div>
          <input
            type="text"
            placeholder="Cari jenis layanan..."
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
                    <th className="py-5 px-6">Jenis Layanan</th>
                    <th className="py-5 px-6">Tarif Mulai Dari</th>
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
                            <div className="flex flex-col">
                              <span className="text-foreground font-bold text-base tracking-tight">
                                {service.title}
                              </span>
                              <span className="text-muted-foreground text-xs font-normal">
                                {service.description}
                              </span>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <span className="inline-flex rounded-xl bg-primary/10 text-primary border border-primary/15 px-3 py-1.5 text-sm font-extrabold shadow-sm">
                            {service.price}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-center">
                          <a
                            href={`https://wa.me/6287847290212?text=Halo%20Dreamzinc%21%20Saya%20tertarik%20dengan%20jasa%20${encodeURIComponent(service.title)}%20dengan%20harga%20${encodeURIComponent(service.price)}.`}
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
                      <div className="flex items-start gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary mt-0.5">
                          <IconComponent className="h-5 w-5" />
                        </span>
                        <div className="space-y-1">
                          <h4 className="text-base font-extrabold text-foreground tracking-tight">
                            {service.title}
                          </h4>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            {service.description}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-muted-foreground/60">
                        #{service.no}
                      </span>
                    </div>

                    {/* Meta badges */}
                    <div className="pt-2">
                      <div className="space-y-1">
                        <div className="text-[10px] uppercase font-bold text-muted-foreground/80 tracking-wider">
                          Mulai Dari
                        </div>
                        <div className="inline-block rounded-xl bg-primary/10 text-primary border border-primary/15 px-3 py-1.5 text-xs font-extrabold">
                          {service.price}
                        </div>
                      </div>
                    </div>

                    {/* Mobile WA Action */}
                    <div className="pt-4">
                      <a
                        href={`https://wa.me/6287847290212?text=Halo%20Dreamzinc%21%20Saya%20tertarik%20dengan%20jasa%20${encodeURIComponent(service.title)}%20dengan%20harga%20${encodeURIComponent(service.price)}.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground shadow hover:opacity-90 active:scale-98 transition-all duration-300 cursor-pointer"
                      >
                        <MessageSquare className="h-4 w-4" />
                        Pesan Layanan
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
