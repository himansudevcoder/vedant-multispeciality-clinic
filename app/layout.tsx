import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import AccessibilityMenu from "@/components/AccessibilityMenu";
import ScrollReveal from "@/components/ScrollReveal";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/site";
import { LOCAL } from "@/lib/local";
import { localGraph } from "@/lib/schema";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const body = Figtree({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#23379b",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),

  icons: {
    icon: "images/logo.png",
  },

  title: {
    default:
      "Vedant Multispeciality Clinic | Dental, X-ray, ECG and Pathology in Padhan Sahi",
    template: "%s | Vedant Clinic",
  },
  description:
    "Vedant Multispeciality Clinic and Vedant Medicine Store, Padhan Sahi 752050, Odisha. Dental treatment, X-ray, ECG, pathology testing and a pharmacy in one building.",
  keywords: [
    "dental clinic in Padhan Sahi",
    "X-ray and ECG near me",
    "pathology lab Padhan Sahi",
    "medicine store Padhan Sahi",
    "Vedant Multispeciality Clinic",
    "clinic in Odisha",
  ],
  openGraph: { type: "website", locale: "en_IN", siteName: SITE.name },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  other: {
    "geo.region": "IN-OR",
    "geo.placename": "Padhan Sahi",
    ...(LOCAL.geo
      ? {
          "geo.position": `${LOCAL.geo.lat};${LOCAL.geo.lng}`,
          ICBM: `${LOCAL.geo.lat}, ${LOCAL.geo.lng}`,
        }
      : {}),
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <FloatingContact />
        <AccessibilityMenu />
        <ScrollReveal />
        <JsonLd data={localGraph()} />
        <BreadcrumbJsonLd />
      </body>
    </html>
  );
}
