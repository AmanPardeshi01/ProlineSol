import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { ScrollProgress } from "@/components/ScrollProgress";
import { SITE } from "@/lib/site";
import { CartProvider } from "@/components/cart/CartProvider";
import { CatalogueProvider } from "@/components/catalogue/CatalogueProvider";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const sora = Sora({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sora",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: "%s | Proline Industrial Solutions",
  },
  description: SITE.description,
  keywords: [
    "industrial automation Pune",
    "PLC programming Pune",
    "HMI VFD servo",
    "industrial maintenance Ranjangaon",
    "AMC industrial Pune",
    "energy saving solutions industry",
    "PCMC MIDC automation",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    locale: "en_IN",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#123C68",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE.name,
  url: SITE.url,
  description: SITE.description,
  telephone: SITE.phone,
  email: SITE.email,
  founder: { "@type": "Person", name: SITE.contactPerson },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Ranjangaon MIDC",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    postalCode: "412220",
    addressCountry: "IN",
  },
  areaServed: ["Pune", "PCMC", "Ranjangaon MIDC"],
  openingHours: "Mo-Sa 09:00-18:00",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="font-sans">
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-white focus:px-5 focus:py-2.5 focus:font-semibold focus:text-navy"
        >
          Skip to content
        </a>
        <CatalogueProvider>
          <CartProvider>
            <ScrollProgress />
            <Header />
            <main id="main">{children}</main>
            <Footer />
            <WhatsAppFab />
          </CartProvider>
        </CatalogueProvider>
      </body>
    </html>
  );
}
