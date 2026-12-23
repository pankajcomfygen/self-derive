import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import { ViewTransition } from "react";
import { Analytics } from "@/components/Analytics";
import { BookingModal } from "@/components/BookingModal";
import { FloatingActions } from "@/components/FloatingActions";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { Motion } from "@/components/Motion";
import { Footer } from "@/components/sections/Footer";
import { businessLd, websiteLd } from "@/lib/seo";
import { siteUrl } from "@/lib/site";
import "./globals.css";

/** Body copy. */
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

/** Headlines and big numbers. */
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  // Optical sizing: the tighter, more characterful cut is used automatically at headline sizes.
  axes: ["opsz"],
  display: "swap",
});

/** Italic accent phrase inside headlines. */
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  weight: "400",
  style: "italic",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // Google Search Console verification, set at launch.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};

export const viewport: Viewport = {
  themeColor: "#0c1a26",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${jakarta.variable} ${bricolage.variable} ${instrument.variable}`} suppressHydrationWarning>
      <body className="min-h-dvh">
        {/* Enables scroll-reveal styles only when JS runs, so content is never hidden without it. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-semibold">
          Skip to content
        </a>
        <JsonLd data={businessLd} />
        <JsonLd data={websiteLd} />
        <Header />
        <main id="main">
          <ViewTransition default="page">{children}</ViewTransition>
        </main>
        <Footer />
        <BookingModal />
        <FloatingActions />
        <Motion />
        <Analytics />
      </body>
    </html>
  );
}
