"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/constants";

interface ProjectItem {
  id: string;
  code: string;
  title: string;
  category: "all" | "iot" | "web" | "ai";
  categoryLabel: string;
  description: string;
  techStack: string[];
  deliverables: string;
  status: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: "p1",
    code: "CASE-IOT.01",
    title: "Monitoring Tanaman Otomatis Pakai IoT",
    category: "iot",
    categoryLabel: "Hardware / IoT",
    description: "Cek suhu, kelembaban, dan cahaya otomatis lewat sensor. Pompa air nyala sendiri. Semua bisa dipantau dari website.",
    techStack: ["ESP32 (C++)", "MQTT", "Next.js", "Chart.js", "MySQL"],
    deliverables: "Program sensor, rangkaian PCB, website monitoring, laporan",
    status: "ACC SIDANG [NILAI A]",
  },
  {
    id: "p2",
    code: "CASE-AI.02",
    title: "Deteksi Penyakit Mata Pakai AI",
    category: "ai",
    categoryLabel: "Computer Vision",
    description: "AI yang bisa mengenali penyakit retina mata dari foto. Akurasi 94.2%, langsung bisa dicoba lewat website.",
    techStack: ["Python", "PyTorch", "FastAPI", "Next.js", "Docker"],
    deliverables: "Data olahan, model AI, website demo, hasil uji akurasi",
    status: "LOLOS SIDANG & JURNAL",
  },
  {
    id: "p3",
    code: "CASE-WEB.03",
    title: "Sistem Manajemen Logistik & Antrean Multi-Cabang",
    category: "web",
    categoryLabel: "Enterprise Web",
    description: "Aplikasi web lengkap: beda hak akses tiap user, bikin invoice otomatis, dan tracking barang pakai barcode.",
    techStack: ["Laravel 11", "MySQL", "Tailwind CSS", "REST API"],
    deliverables: "Source code, desain database, panduan pengguna",
    status: "ACC BEBAS REVISI",
  },
  {
    id: "p4",
    code: "CASE-IOT.04",
    title: "Smart Home Security: Face Recognition & Bot Telegram",
    category: "iot",
    categoryLabel: "Hardware / IoT",
    description: "Kamera kenali wajah penghuni rumah. Pintu buka otomatis, kalau orang asing masuk langsung kirim notif ke Telegram.",
    techStack: ["Raspberry Pi", "OpenCV", "Telegram Bot API", "SQLite"],
    deliverables: "Program kamera, casing 3D, skema rangkaian",
    status: "ACC SIDANG TA",
  },
  {
    id: "p5",
    code: "CASE-AI.05",
    title: "Rekomendasi Topik Skripsi Otomatis Pakai AI",
    category: "ai",
    categoryLabel: "NLP / Data Science",
    description: "AI cocokkan minat mahasiswa dengan keahlian dosen pembimbing. Tinggal input, langsung dapat rekomendasi.",
    techStack: ["Python", "Scikit-Learn", "FastAPI", "React", "PostgreSQL"],
    deliverables: "Kode algoritma, hasil uji, website dashboard",
    status: "ACC SIDANG SKRIPSI",
  },
  {
    id: "p6",
    code: "CASE-WEB.06",
    title: "E-Voting BEM Online dengan Keamanan Enkripsi",
    category: "web",
    categoryLabel: "Web System",
    description: "Voting online anti-curang: verifikasi pakai email kampus, semua suara terenkripsi, hasil langsung keliatan.",
    techStack: ["Next.js", "TypeScript", "Prisma ORM", "PostgreSQL"],
    deliverables: "Source code, log audit, hasil tes performa",
    status: "ACC SIDANG [NILAI A]",
  },
];

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState<"all" | "iot" | "web" | "ai">("all");

  const filteredProjects = activeTab === "all"
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeTab);

  return (
    <section id="portfolio" className="px-4 sm:px-6 py-20 border-b border-border/70 scroll-mt-14">
      <div className="mx-auto max-w-5xl">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2 font-mono text-xs text-muted-foreground uppercase">
              <span>[03]</span>
              <span className="text-border">/</span>
              <span>Contoh Proyek</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
              Proyek yang Sudah Kami Kerjakan
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-muted-foreground max-w-xl">
              Contoh nyata proyek mahasiswa yang kami bantu sampai lolos sidang.
            </p>
          </div>

          {/* Minimalist Filter Tabs */}
          <div className="flex items-center gap-1 border border-border p-1 rounded-md bg-card shrink-0">
            {[
              { id: "all", label: "All" },
              { id: "web", label: "Web App" },
              { id: "iot", label: "IoT" },
              { id: "ai", label: "AI / ML" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as "all" | "iot" | "web" | "ai")}
                className={`px-3 py-1.5 rounded font-mono text-xs transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-foreground text-background font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProjects.map((project) => {
            const projectWaUrl = getWhatsAppUrl(
              `Halo Dreamzinc! Saya tertarik dengan studi kasus proyek portfolio: "${project.title}". Apakah bisa konsultasi proyek dengan topik serupa?`
            );

            return (
              <div
                key={project.id}
                className="rounded-md border border-border bg-card p-5 flex flex-col justify-between hover:border-foreground/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-border/60 mb-3">
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {project.code}
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-foreground border border-border px-1.5 py-0.2 rounded">
                      {project.status}
                    </span>
                  </div>

                  <h3 className="text-sm font-semibold text-foreground mb-2 leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-normal mb-4">
                    {project.description}
                  </p>

                  <div className="text-[11px] text-muted-foreground mb-4 p-2.5 rounded border border-border/50 bg-secondary/20">
                    <span className="font-mono text-[10px] uppercase text-foreground/80 block mb-0.5">
                      Luaran:
                    </span>
                    {project.deliverables}
                  </div>
                </div>

                <div className="pt-3 border-t border-border/50 space-y-3">
                  <div className="flex flex-wrap gap-1">
                    {project.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="font-mono text-[10px] px-1.5 py-0.5 rounded border border-border text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={projectWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-between pt-1 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors group"
                  >
                    <span>Tanya soal proyek ini</span>
                    <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
