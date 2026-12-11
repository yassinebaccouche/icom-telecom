import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import CookieConsent from "./CookieConsent";
import AnalyticsClient from "./AnalyticsClient";
import ScrollTop from "./ScrollTop";
import "./globals.css";
import "./index.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Icom Telecom — Un monde plus proche",
  description: "Solutions mobiles, fibre et professionnelles pour un monde plus connecté.",
  icons: {
    icon: "/images/icom-logo.jpg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ScrollTop />
        {children}
        <CookieConsent />
        <AnalyticsClient />
      </body>
    </html>
  );
}
