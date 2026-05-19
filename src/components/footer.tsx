"use client";

import React from "react";
import { MessageSquare, Mail } from "lucide-react";

// Custom Instagram icon component to replace deprecated brand icon in lucide-react v1
const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function Footer() {
  return (
    <>
      <footer className="bg-card text-card-foreground py-16 px-6 transition-colors border-t border-border">
        <div className="mx-auto max-w-7xl">
          
          {/* Main Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            
            {/* Column 1: Brand Info */}
            <div className="space-y-4">
              <span className="text-2xl font-extrabold text-foreground tracking-tight">
                Dreamzinc
              </span>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs font-medium">
                Solusi cerdas untuk pembuatan website, prototype IoT, aplikasi mobile, desain PCB, desain 3D/casing, serta laporan/proposal magang dan tugas akhir. Kami hadir untuk membantu kesuksesan akademik dan teknis Anda.
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-foreground">Navigasi</h4>
              <div className="flex flex-col gap-3 text-sm font-medium">
                <a href="#layanan" className="text-muted-foreground hover:text-primary transition-colors">Layanan</a>
                <a href="#harga" className="text-muted-foreground hover:text-primary transition-colors">Harga</a>
                <a href="#faq" className="text-muted-foreground hover:text-primary transition-colors">FAQ</a>
              </div>
            </div>

            {/* Column 3: Contact Info */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-foreground">Kontak Kami</h4>
              <div className="flex flex-col gap-3.5 text-sm font-medium">
                
                {/* WhatsApp Link */}
                <a
                  href="https://wa.me/6287847290212"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-muted-foreground hover:text-primary transition-colors"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-foreground">
                    <MessageSquare className="h-4.5 w-4.5" />
                  </span>
                  087847290212 (WhatsApp)
                </a>

                {/* Email Link */}
                <a
                  href="mailto:dreamzinc.id@gmail.com"
                  className="flex items-center gap-2.5 text-muted-foreground hover:text-primary transition-colors"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-foreground">
                    <Mail className="h-4.5 w-4.5" />
                  </span>
                  dreamzinc.id@gmail.com
                </a>

                {/* Instagram Link */}
                <a
                  href="https://instagram.com/dreamzinc.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-muted-foreground hover:text-primary transition-colors"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-foreground">
                    <InstagramIcon className="h-4.5 w-4.5" />
                  </span>
                  @dreamzinc.id
                </a>

              </div>
            </div>

          </div>

          {/* Bottom Copyright Area */}
          <div className="pt-8 border-t border-border/50 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs text-muted-foreground/70 font-semibold text-center sm:text-left">
              &copy; 2026 Dreamzinc. All rights reserved.
            </p>
            <p className="text-[10px] text-muted-foreground/50 font-medium max-w-md text-center sm:text-right">
              Disclaimer: Layanan pengerjaan tugas dari Dreamzinc disediakan sebagai referensi belajar dan bantuan studi terarah. Kami tidak mendukung kecurangan akademik yang melanggar ketentuan institusi pendidikan Anda.
            </p>
          </div>

        </div>
      </footer>

      {/* FLOATING WHATSAPP CTA BUTTON */}
      <a
        href="https://wa.me/6287847290212"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-2xl hover:opacity-90 hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer shadow-primary/30"
        aria-label="Chat WhatsApp Dreamzinc"
      >
        <MessageSquare className="h-7 w-7" />
      </a>
    </>
  );
}
