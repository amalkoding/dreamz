"use client";

import React, { useState, useMemo } from "react";
import { Check, ArrowRight } from "lucide-react";
import { WHATSAPP_NUMBER, getWhatsAppUrl } from "@/lib/constants";

export interface ProjectCategory {
  id: string;
  name: string;
  code: string;
  basePrice: number;
  description: string;
  deliverables: string[];
}

export interface DeadlineOption {
  id: string;
  name: string;
  durationText: string;
  multiplier: number;
}

export interface AddOnOption {
  id: string;
  name: string;
  code: string;
  price: number;
  description: string;
}

const CATEGORIES: ProjectCategory[] = [
  {
    id: "crud-basic",
    name: "Web App Sederhana / CRUD",
    code: "CAT-WEB.01",
    basePrice: 3000000,
    description: "Website biasa: kelola data, login admin, filter & download dokumen.",
    deliverables: ["Source code lengkap", "Database siap pakai", "Panduan cara jalankan"],
  },
  {
    id: "iot-interactive",
    name: "Web App Interaktif + API / IoT",
    code: "CAT-IOT.02",
    basePrice: 5000000,
    description: "Gabungan hardware sensor + website monitoring data secara realtime.",
    deliverables: ["Program untuk hardware", "Website monitoring", "Skema rangkaian & dokumentasi"],
  },
  {
    id: "advanced-ml",
    name: "Advanced / Machine Learning / System Complex",
    code: "CAT-AI.03",
    basePrice: 8000000,
    description: "Proyek AI: deteksi gambar, analisis teks, sistem rekomendasi, atau sistem yang kompleks.",
    deliverables: ["File training model", "Website + API", "Hasil uji akurasi"],
  },
];

const DEADLINES: DeadlineOption[] = [
  {
    id: "relaxed",
    name: "Santai",
    durationText: "> 1 Bulan",
    multiplier: 1.0,
  },
  {
    id: "normal",
    name: "Normal",
    durationText: "2 – 4 Minggu",
    multiplier: 1.1,
  },
  {
    id: "express",
    name: "Ekspres",
    durationText: "< 2 Minggu",
    multiplier: 1.25,
  },
];

const ADD_ONS: AddOnOption[] = [
  {
    id: "report-doc",
    name: "Dokumentasi / Penulisan Bab Laporan",
    code: "+DOC_BAB",
    price: 500000,
    description: "Bantu nulis laporan Bab 3 & Bab 4 sesuai format kampusmu.",
  },
  {
    id: "defense-prep",
    name: "Bimbingan & Simulasi Sidang",
    code: "+MOCK_SIDANG",
    price: 300000,
    description: "Latihan tanya jawab sidang 1-on-1, biar kamu percaya diri di depan dosen.",
  },
];

export default function PriceCalculator() {
  const [selectedCategory, setSelectedCategory] = useState<string>("iot-interactive");
  const [selectedDeadline, setSelectedDeadline] = useState<string>("normal");
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(["defense-prep"]);

  const formatRupiah = (value: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  const currentCategory = useMemo(
    () => CATEGORIES.find((c) => c.id === selectedCategory) || CATEGORIES[0],
    [selectedCategory]
  );

  const currentDeadline = useMemo(
    () => DEADLINES.find((d) => d.id === selectedDeadline) || DEADLINES[1],
    [selectedDeadline]
  );

  const addOnsTotal = useMemo(() => {
    return selectedAddOns.reduce((total, addOnId) => {
      const item = ADD_ONS.find((a) => a.id === addOnId);
      return total + (item ? item.price : 0);
    }, 0);
  }, [selectedAddOns]);

  const baseCalculated = currentCategory.basePrice * currentDeadline.multiplier;
  const estimatedTotal = Math.round(baseCalculated + addOnsTotal);

  const handleToggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedAddOnNames = selectedAddOns
    .map((id) => ADD_ONS.find((a) => a.id === id)?.name)
    .filter(Boolean);

  const waMessage = useMemo(() => {
    const addOnText =
      selectedAddOnNames.length > 0 ? selectedAddOnNames.join(", ") : "Tidak ada";

    return (
      `Halo Dreamzinc! Saya telah mencoba Kalkulator Estimasi Biaya di dreamzinc.id:\n\n` +
      `📌 *Kategori Proyek:* ${currentCategory.name} (${formatRupiah(currentCategory.basePrice)})\n` +
      `⏱️ *Target Deadline:* ${currentDeadline.name} (${currentDeadline.durationText} - ${currentDeadline.multiplier}x)\n` +
      `➕ *Fitur Tambahan:* ${addOnText}\n` +
      `💰 *Estimasi Total:* ${formatRupiah(estimatedTotal)}\n\n` +
      `Mohon info ketersediaan slot pengerjaan dan jadwal briefing awal via Google Meet / WhatsApp. Terima kasih!`
    );
  }, [currentCategory, currentDeadline, selectedAddOnNames, estimatedTotal]);

  const waUrl = getWhatsAppUrl(waMessage, WHATSAPP_NUMBER);

  return (
    <section id="kalkulator" className="px-4 sm:px-6 py-20 border-b border-border/70 scroll-mt-14">
      <div className="mx-auto max-w-5xl">
        
        {/* Section Header */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-2 font-mono text-xs text-muted-foreground uppercase">
            <span>[02]</span>
            <span className="text-border">/</span>
            <span>Hitung Biaya</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
            Berapa Biayanya?
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-muted-foreground max-w-xl">
            Pilih jenis proyek, deadline, dan tambahan yang kamu mau. Langsung keliatan estimasinya.
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Options (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* 1. Category */}
            <div className="space-y-3">
              <label className="font-mono text-xs text-foreground uppercase tracking-wider block">
                1. Pilih Jenis Proyek
              </label>

              <div className="space-y-2.5">
                {CATEGORIES.map((cat) => {
                  const isSelected = selectedCategory === cat.id;

                  return (
                    <div
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`cursor-pointer rounded-md p-4 border transition-all ${
                        isSelected
                          ? "bg-secondary/40 border-foreground text-foreground"
                          : "bg-card border-border hover:border-foreground/40 text-foreground/90"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[10px] text-muted-foreground">
                              {cat.code}
                            </span>
                            <span className="text-sm font-semibold text-foreground">
                              {cat.name}
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground leading-normal">
                            {cat.description}
                          </p>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="font-mono text-xs font-bold text-foreground">
                            {formatRupiah(cat.basePrice)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 2. Deadline */}
            <div className="space-y-3">
              <label className="font-mono text-xs text-foreground uppercase tracking-wider block">
                2. Mau Selesai Kapan?
              </label>

              <div className="grid grid-cols-3 gap-2.5">
                {DEADLINES.map((dl) => {
                  const isSelected = selectedDeadline === dl.id;

                  return (
                    <div
                      key={dl.id}
                      onClick={() => setSelectedDeadline(dl.id)}
                      className={`cursor-pointer rounded-md p-3 border text-center transition-all ${
                        isSelected
                          ? "bg-secondary/40 border-foreground text-foreground"
                          : "bg-card border-border hover:border-foreground/40 text-muted-foreground"
                      }`}
                    >
                      <div className="text-xs font-semibold text-foreground">{dl.name}</div>
                      <div className="font-mono text-[11px] text-muted-foreground mt-0.5">{dl.durationText}</div>
                      <div className="font-mono text-[10px] text-muted-foreground/80 mt-1">
                        [{dl.multiplier}x]
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 3. Add-ons */}
            <div className="space-y-3">
              <label className="font-mono text-xs text-foreground uppercase tracking-wider block">
                3. Tambahan (Opsional)
              </label>

              <div className="space-y-2.5">
                {ADD_ONS.map((addon) => {
                  const isChecked = selectedAddOns.includes(addon.id);

                  return (
                    <div
                      key={addon.id}
                      onClick={() => handleToggleAddOn(addon.id)}
                      className={`cursor-pointer rounded-md p-3.5 border flex items-start gap-3 transition-all ${
                        isChecked
                          ? "bg-secondary/40 border-foreground"
                          : "bg-card border-border hover:border-foreground/40"
                      }`}
                    >
                      <div
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                          isChecked
                            ? "bg-foreground text-background border-foreground"
                            : "border-muted-foreground/40 bg-background"
                        }`}
                      >
                        {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
                      </div>

                      <div className="flex-grow">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-foreground">
                            {addon.name}
                          </span>
                          <span className="font-mono text-xs text-foreground">
                            +{formatRupiah(addon.price)}
                          </span>
                        </div>
                        <p className="text-[11px] text-muted-foreground mt-0.5 leading-normal">
                          {addon.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Estimate Summary Panel (5 cols) */}
          <div className="lg:col-span-5 sticky top-20">
            <div className="rounded-lg border border-border bg-card p-5 sm:p-6 space-y-5">
              
              <div className="flex items-center justify-between pb-3 border-b border-border">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Spec Summary
                </span>
                <span className="font-mono text-[10px] text-muted-foreground">
                  [CALC_v2]
                </span>
              </div>

              {/* Line items */}
              <div className="space-y-2.5 text-xs font-mono">
                <div className="flex justify-between items-start gap-2">
                  <span className="text-muted-foreground">Category:</span>
                  <span className="text-foreground text-right">{currentCategory.name}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Base:</span>
                  <span className="text-foreground">{formatRupiah(currentCategory.basePrice)}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Deadline:</span>
                  <span className="text-foreground">{currentDeadline.name} ({currentDeadline.multiplier}x)</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Add-ons:</span>
                  <span className="text-foreground">{formatRupiah(addOnsTotal)}</span>
                </div>
              </div>

              {/* Total Calculation */}
              <div className="pt-4 border-t border-border space-y-1">
                <span className="font-mono text-[10px] uppercase text-muted-foreground tracking-wider block">
                  Estimasi Total Biaya
                </span>
                <div className="font-mono text-2xl sm:text-3xl font-extrabold text-foreground">
                  {formatRupiah(estimatedTotal)}
                </div>
                <p className="text-[11px] text-muted-foreground pt-1 leading-normal">
                  Bayar DP 50% dulu, sisanya setelah kamu puas lihat hasilnya.
                </p>
              </div>

              {/* Deliverables Checklist */}
              <div className="pt-3 border-t border-border/60 space-y-1.5">
                <span className="font-mono text-[10px] uppercase text-muted-foreground tracking-wider block mb-2">
                  Yang Kamu Dapat:
                </span>
                {currentCategory.deliverables.map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-foreground/80">
                    <span className="text-foreground/40 font-mono text-[10px]">✓</span>
                    <span>{item}</span>
                  </div>
                ))}
                <div className="flex items-center gap-2 text-xs text-foreground/80">
                  <span className="text-foreground/40 font-mono text-[10px]">✓</span>
                  <span>Garansi 3x revisi gratis</span>
                </div>
              </div>

              {/* Direct CTA */}
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-md bg-foreground text-background hover:bg-foreground/90 py-3 px-4 text-xs sm:text-sm font-semibold tracking-tight transition-all"
              >
                <span>Lanjut Chat WhatsApp</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>

              <div className="text-center font-mono text-[10px] text-muted-foreground">
                WA: {WHATSAPP_NUMBER} • Konsultasi Gratis
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
