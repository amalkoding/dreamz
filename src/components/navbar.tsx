"use client";

import React, { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, Menu, X, MessageSquare, Coins } from "lucide-react";

export default function Navbar() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  const navLinks = [
    { label: "Layanan", href: "#layanan" },
    { label: "Harga", href: "#harga" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-md transition-all">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <span className="text-2xl font-extrabold tracking-tight text-foreground transition-colors hover:text-primary">
            Dreamzinc
          </span>
        </a>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop actions */}
        <div className="hidden md:flex items-center gap-4">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="rounded-lg p-2 text-muted-foreground hover:bg-muted transition-colors cursor-pointer"
            aria-label="Toggle Theme"
          >
            {mounted && resolvedTheme === "dark" ? (
              <Sun className="h-5 w-5 text-amber-500" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </button>

          {/* Cari Cuan CTA */}
          <a
            id="navbar-cari-cuan-desktop"
            href="https://docs.google.com/forms/d/e/1FAIpQLSd5XwhWnPEfLi_nBIv2o53b6WwPD8K2Md1DKSZtS3zlgTxS0w/viewform?usp=publish-editor"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-5 py-2.5 text-sm font-bold text-amber-600 dark:text-amber-400 shadow-xs hover:bg-amber-500/20 active:scale-98 transition-all duration-300"
          >
            <Coins className="h-4 w-4" />
            Cari Cuan
          </a>

          {/* WA CTA */}
          <a
            href="https://wa.me/6287847290212"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-sm hover:opacity-90 active:scale-98 transition-all duration-300"
          >
            <MessageSquare className="h-4 w-4" />
            Pesan
          </a>
        </div>

        {/* Mobile Navbar Hamburger & Toggle */}
        <div className="flex items-center gap-3 md:hidden">
          {/* Theme Toggle Mobile */}
          <button
            onClick={toggleTheme}
            className="rounded-lg p-2 text-muted-foreground hover:bg-muted transition-colors cursor-pointer"
            aria-label="Toggle Theme"
          >
            {mounted && resolvedTheme === "dark" ? (
              <Sun className="h-5 w-5 text-amber-500" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </button>

          {/* Menu button */}
          <button
            onClick={() => setIsMenuOpen(true)}
            className="rounded-lg p-2 text-foreground hover:bg-muted transition-all cursor-pointer"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>
    </nav>

    {/* Mobile Drawer (Sheet styled from scratch) - Rendered outside <nav> to prevent backdrop-filter stacking issues */}
    {isMenuOpen && (
      <div className="fixed inset-0 z-[100] flex justify-end">
        {/* Backdrop overlay */}
        <div
          className="fixed inset-0 bg-foreground/25 backdrop-blur-xs animate-fade-in cursor-pointer"
          onClick={() => setIsMenuOpen(false)}
        />

        {/* Drawer content */}
        <div className="relative z-10 w-full max-w-xs h-full bg-card text-card-foreground p-6 shadow-2xl flex flex-col justify-between border-l border-border/80 animate-slide-in">
          <div>
            <div className="flex items-center justify-between mb-8">
              <span className="text-xl font-extrabold text-foreground">Dreamzinc</span>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="rounded-lg p-2 text-muted-foreground hover:bg-muted transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Vertical Links */}
            <div className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-base font-semibold text-foreground hover:text-primary transition-colors border-b border-border/50 pb-3"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* CTA buttons in drawer */}
          <div className="mt-auto flex flex-col gap-3">
            <a
              id="navbar-cari-cuan-mobile"
              href="https://docs.google.com/forms/d/e/1FAIpQLSd5XwhWnPEfLi_nBIv2o53b6WwPD8K2Md1DKSZtS3zlgTxS0w/viewform?usp=publish-editor"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-5 py-3.5 text-sm font-bold text-amber-600 dark:text-amber-400 shadow-xs hover:bg-amber-500/20 active:scale-98 transition-all duration-300"
            >
              <Coins className="h-4 w-4" />
              Cari Cuan
            </a>
            <a
              href="https://wa.me/6287847290212"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground shadow-sm hover:opacity-90 transition-all duration-300"
            >
              <MessageSquare className="h-4 w-4" />
              Chat WhatsApp
            </a>
          </div>
        </div>
      </div>
    )}
  </>
);
}
