import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileActionBar from "@/components/layout/MobileActionBar";
import JsonLd from "@/components/JsonLd";
import { business } from "@/lib/business";
import "./globals.css";

const bodyFont = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const headingFont = Lora({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://www.anowaramedical.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${business.name} | Diagnostic & Pathology Center in Dhanmondi, Dhaka`,
    template: `%s | ${business.name}`,
  },
  description: business.tagline,
  keywords: [
    "diagnostic center Dhanmondi",
    "FNAC test Dhaka",
    "pathology lab Dhanmondi",
    "histopathology Dhaka",
    "Pap smear Dhaka",
    "cytology lab Bangladesh",
  ],
  openGraph: {
    title: `${business.name} | Diagnostic & Pathology Center`,
    description: business.tagline,
    url: siteUrl,
    siteName: business.name,
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bodyFont.variable} ${headingFont.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <JsonLd />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary-700 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <div className="h-16 md:hidden" aria-hidden="true" />
        <MobileActionBar />
      </body>
    </html>
  );
}
