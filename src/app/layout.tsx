import type { Metadata } from "next";
import "./globals.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://turkcenin-izinde.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Türkçenin İzinde | Tracing Turkic — Tarihsel Dil ve Yazı Atlası",
    template: "%s | Türkçenin İzinde",
  },
  description:
    "Proto-Türkçe kuramsal rekonstrüksiyonlarından MÖ 209 Mete Han dönemine, Orhon–Yenisey yazıtlarından İpek Yolu hukuk/tıp yazmalarına, Tanzimat ve Cumhuriyet'ten 2026 yılında 38 Türk diline uzanan 54 kaynaklı dijital akademik araştırma arşivi.",
  keywords: [
    "Türkçenin İzinde",
    "Tracing Turkic",
    "Türk dilleri",
    "Orhun Yazıtları",
    "Göktürkçe",
    "Eski Uygurca",
    "Tarihsel dilbilim",
    "Ortak Türk Alfabesi",
    "Turkic languages",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    alternateLocale: ["en_US"],
    url: "/",
    siteName: "Türkçenin İzinde",
    title: "Türkçenin İzinde | Tracing Turkic — Tarihsel Dil ve Yazı Atlası",
    description:
      "38 Türk dili, 13 tarihsel dönem, 10 yazı sistemi, 7 temel yazıt, 16 coğrafi bölge ve 54 doğrulanmış akademik kaynakla Proto-Türkçeden 2026'ya etkileşimli dijital araştırma platformu.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Türkçenin İzinde | Tracing Turkic",
    description:
      "Türk dilinin Proto-Türkçeden 2026'ya tarihini, 38 Türk dilini, 10 yazı sistemini ve edebiyatını 54 akademik kaynakla inceleyen dijital araştırma arşivi.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className="min-h-screen bg-[#f8f6f1] text-[#0f172a] antialiased selection:bg-[#0e7490]/20 selection:text-[#0f172a]">
        {children}
      </body>
    </html>
  );
}
