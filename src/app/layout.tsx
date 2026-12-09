import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Cormorant_Garamond, EB_Garamond } from "next/font/google";
import { content } from "@/lib/data";
import "./globals.css";

// Fontlar next/font ile self-host edilir: harici istek yok, layout-shift yok.
// latin-ext: Türkçe karakterler (ş, ğ, ı, İ) için gerekli.
// Caslon: 18. yüzyıl matbaa harfi; metin ve başlıkta iki optik boyutu.
const text = EB_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-text",
});

const display = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: "500",
  display: "swap",
  variable: "--font-display",
});

const { site, profile } = content;

// Meta etiketleri build anında üretildiğinden varsayılan (TR) dil kullanılır.
const defaultTitle = `${profile.name} — ${profile.title.tr}`;
const defaultDescription = site.description.tr;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: defaultTitle,
    template: `%s — ${profile.name}`,
  },
  description: defaultDescription,
  keywords: [
    profile.name,
    profile.title.tr,
    profile.title.en,
    "portfolyo",
    "portfolio",
    "CV",
    "yapay zeka",
    "derin öğrenme",
    "makine öğrenmesi",
    "LLM",
    "RAG",
    "frontend",
    "görüntü işleme",
    "fen bilgisi öğretmenliği",
  ],
  authors: [{ name: profile.name, url: site.url }],
  creator: profile.name,
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    alternateLocale: "en_US",
    url: site.url,
    siteName: site.name,
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: site.ogImage,
        width: 1200,
        height: 630,
        alt: defaultTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [site.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#f3ece1",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="tr"
      suppressHydrationWarning
      className={`${text.variable} ${display.variable}`}
    >
      <body className="min-h-dvh font-sans antialiased">
        {children}
        {/* Cloudflare Web Analytics */}
        <Script
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "7b3c6487bc1b4c969d171e139a6f4eb8"}'
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
