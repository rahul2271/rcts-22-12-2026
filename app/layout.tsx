import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import "lenis/dist/lenis.css";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
// import MobileBar from "@/components/MobileBar";
import QuoteModalProvider from "@/components/QuoteModal";
import ExitIntent from "@/components/ExitIntent";
import FloatingContact from "@/components/FloatingContact";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { orgGraph } from "@/lib/schema";
import { site } from "@/lib/site";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap", weight: ["400", "500", "600", "700"] });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const viewport: Viewport = { themeColor: "#FFFFFF", width: "device-width", initialScale: 1, viewportFit: "cover" };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Websites, CRMs & ERPs That Make Money`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.founder.name, url: `${site.url}/about` }],
  creator: site.name,
  publisher: site.name,
  keywords: ["web designing company in Mohali", "website designing company Chandigarh", "web development company Mohali", "Next.js agency India", "CRM development", "ERP development", "SEO company Mohali", "UI UX design agency", "digital marketing agency Punjab"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_IN", url: site.url, siteName: site.name, title: `${site.name} | ${site.tagline}`, description: site.description },
  twitter: { card: "summary_large_image", title: `${site.name} | ${site.tagline}`, description: site.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  formatDetection: { telephone: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <JsonLd data={orgGraph} />
        <SmoothScroll /><ScrollProgress />
        
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-[100] focus:bg-gold focus:text-ink focus:p-3">Skip to content</a>
        <QuoteModalProvider>
        <Header />
        <main id="main" className="pt-20">{children}</main>
        <Footer />
        </QuoteModalProvider>
        <div className="h-16 md:hidden" aria-hidden />
        {/* <MobileBar /> */}
        <ExitIntent /><FloatingContact />
        {site.gtm && (
          <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${site.gtm}');`}</Script>
        )}
      </body>
    </html>
  );
}
