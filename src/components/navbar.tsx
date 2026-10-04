"use client";

import React, { useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, Menu, X, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { getWhatsAppUrl } from "@/lib/constants";

export default function Navbar() {
  const { setTheme, resolvedTheme } = useTheme();
  const mounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  const navLinks = [
    { label: "Workflow", href: "#workflow" },
    { label: "Calculator", href: "#kalkulator" },
    { label: "Projects", href: "#portfolio" },
    { label: "Reviews", href: "#testimoni" },
    { label: "FAQ", href: "#faq" },
  ];

  const defaultWaUrl = getWhatsAppUrl(
    "Halo Dreamzinc! Saya mahasiswa Teknik/Informatika dan ingin konsultasi mengenai proyek tugas akhir/skripsi saya."
  );

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/90 backdrop-blur-md transition-colors">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 h-14">
          
          {/* Brand */}
          <a href="#" className="flex items-center gap-2.5 group">
            <Image
              src="/android-chrome-512x512.png"
              alt="Dreamzinc Logo"
              width={20}
              height={20}
              className="h-5 w-5 rounded-sm"
            />
            <span className="font-mono text-sm font-semibold tracking-tight text-foreground">
              dreamzinc<span className="text-muted-foreground">.id</span>
            </span>
            <span className="hidden sm:inline-flex items-center rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
              lab/v2.4
            </span>
          </a>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={toggleTheme}
              className="flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all cursor-pointer"
              aria-label="Toggle Theme"
            >
              {mounted && resolvedTheme === "dark" ? (
                <Sun className="h-3.5 w-3.5" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )}
            </button>

            <a
              href={defaultWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-md bg-foreground text-background hover:bg-foreground/90 px-3.5 py-1.5 text-xs font-semibold tracking-tight transition-all"
            >
              <span>Konsultasi WA</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            {/* Mobile hamburger */}
            <button
              onClick={() => setIsMenuOpen(true)}
              className="flex h-8 w-8 items-center justify-center rounded-md border border-border text-foreground md:hidden cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end md:hidden">
          <div
            className="fixed inset-0 bg-background/80 backdrop-blur-xs animate-fade-in"
            onClick={() => setIsMenuOpen(false)}
          />
          <div className="relative z-10 w-full max-w-xs h-full bg-background border-l border-border p-6 flex flex-col justify-between animate-slide-in">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-border mb-6">
                <span className="font-mono text-sm font-bold text-foreground">
                  dreamzinc<span className="text-muted-foreground">.id</span>
                </span>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="p-1 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="py-2.5 px-3 rounded-md text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-border">
              <a
                href={defaultWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="flex w-full items-center justify-center gap-1.5 rounded-md bg-foreground text-background py-2.5 text-xs font-semibold"
              >
                <span>Konsultasi WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
