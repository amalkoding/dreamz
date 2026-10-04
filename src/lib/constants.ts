/**
 * Konfigurasi Utama & Kontak Dreamzinc
 * Ganti WHATSAPP_NUMBER dengan nomor WhatsApp bisnis Anda (format internasional tanpa '+' atau spasi, contoh: 6287847290212)
 */
export const WHATSAPP_NUMBER = "6287847290212";

export const SITE_CONFIG = {
  brandName: "Dreamzinc",
  domain: "dreamzinc.id",
  tagline: "Studio Pengerjaan & Pendampingan Tugas Akhir Informatika & Teknik Komputer",
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappDisplay: "0878-4729-0212",
  email: "dreamzinc.id@gmail.com",
  instagram: "@dreamzinc.id",
  instagramUrl: "https://instagram.com/dreamzinc.id",
};

/**
 * Helper untuk membuat URL WhatsApp langsung dengan pesan terenkod
 */
export function getWhatsAppUrl(message: string, customNumber: string = WHATSAPP_NUMBER): string {
  return `https://wa.me/${customNumber}?text=${encodeURIComponent(message)}`;
}
