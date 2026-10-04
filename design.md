# Design System & Aesthetic Guide: Flat Monochrome Tech Studio
**Brand**: dreamzinc.id  
**Philosophy**: Anti-"AI Slop" — Craft, Engineering Precision, & Minimalist Brutalism/Modernism  
**Inspirasi Utama**: [Linear.app](https://linear.app), [Vercel](https://vercel.com), [Resend](https://resend.com), [Raycast](https://raycast.com), & [GitHub](https://github.com)

---

## 1. Problem Statement: Kenapa Desain AI Kelihatan "Sama Semua"?
Banyak landing page hasil AI generator terjebak dalam pola klise yang mudah ditebak:
- ❌ **Neon Blob Blur Berlebihan**: Lingkaran gradien ungu/cyan/emerald blur 140px di sembarang tempat.
- ❌ **Rainbow Gradient Text**: Gradien teks cyan-ke-emerald di setiap judul besar.
- ❌ **Pill Badges Generik**: Badge lonjong dengan titik pulsing `animate-ping` di setiap komponen.
- ❌ **Bubbly Cards & Over-rounding**: Rounded 3xl/4xl yang membuat antarmuka terasa kekanak-kanakan alih-alih profesional.

---

## 2. Solusi: Prinsip Desain "Flat Modern Hitam-Putih"

### A. Palet Warna Monokromatik Berpresisi Tinggi
Menggunakan palet *Obsidian & Zinc* yang tajam, kontras tinggi, dan fungsional:
- **Background Utama**: Pure Deep Black (`#000000` / `zinc-950`)
- **Surface / Card**: Zinc 900 (`#121214` / `#18181b`)
- **Card Hover / Accent Surface**: Zinc 800/850 (`#202024`)
- **Borders & Dividers**: Hairline subtle border (`#27272a` atau `rgba(255, 255, 255, 0.08)`)
- **Primary Text**: Stark Pure White (`#ffffff` / `zinc-50`)
- **Secondary / Subtitle Text**: Muted Zinc 400 (`#a1a1aa`)
- **Tertiary / Caption Text**: Subtle Zinc 500 (`#71717a`)
- **Interactive High Contrast**: Inverted Stark White button (`bg-white text-black hover:bg-zinc-200`)

### B. Tipografi Berbasis Engineering & Hierarki Ketat
- **Sans-Serif (Geist / Inter)**: Untuk headline tegas, tracking ketat (`tracking-tight`), dan weight tebal (`font-bold` / `font-semibold`).
- **Monospace (Geist Mono / JetBrains Mono)**: Digunakan untuk nomor step (`01`, `02`), tag kategori (`[WEB-01]`, `[IOT-SYS]`), multiplier (`1.0x`), dan harga. Memberikan impresi alat kerja developer profesional.

### C. Surface & Border Styling (Hairline Geometry)
- Radius proporsional: `rounded-lg` (8px) hingga `rounded-xl` (12px), tidak over-rounded.
- Garis tepi tegas (*hairline 1px borders*) yang membagi layout secara terstruktur seperti grid arsitektur software.
- Flat shadow atau subtle elevation: Tidak menggunakan glow warna-warni; elevasi diciptakan murni lewat kontras batas tepi dan perubahan warna latar kartu saat hover.

### D. Micro-Interactions
- Hover state yang halus: transisi border dari `zinc-800` ke `zinc-600` atau subtle background shift.
- Tombol CTA utama: Flat White dengan teks hitam tebal — standar emas Vercel/Linear yang langsung menarik mata tanpa terkesan norak.

---

## 3. Komponen Utama & Pola Penerapan

| Komponen | Pola Vercel / Linear | Detail Visual |
|---|---|---|
| **Navbar** | Sticky glass hairline border | Logo minimalis, link abu-abu netral yang berubah putih saat hover, tombol CTA putih solid. |
| **Hero** | Editorial Typography | Headline hitam-putih kontras tinggi, badge monospaced `v2.4 [STABLE]`, zero neon blurs. |
| **Workflow** | Technical Pipeline Diagram | Grid 4 kolom bernomor monospaced (`01` - `04`) dengan garis divider presisi. |
| **Price Calculator** | Interactive Developer Utility | Pilihan kartu flat border, radio checkmark minimalis, tampilan kalkulasi angka monospaced, tombol kirim WA kontras tinggi. |
| **Portfolio** | Project Spec Index | Card berbasis metadata sistem: Arsitektur, Tech Stack monospaced tag, status ACC, dan tombol diskusi teknis. |
| **Testimonials** | Clean Executive Quote | Testimoni ringkas tanpa ornamen bintang emas berlebihan, fokus pada legitimasi akademik dan hasil sidang. |
| **Footer** | Clean Engineering Directory | Status sistem online, tautan terstruktur, disclaimer legal, dan direct chat minimalis. |
