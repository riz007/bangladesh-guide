import type { Metadata } from "next";
import { Inter, Sarabun } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EmergencyBar from "@/components/EmergencyBar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const sarabun = Sarabun({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["thai", "latin"],
  variable: "--font-sarabun",
});

export const metadata: Metadata = {
  title: "Bangladesh Travel Guide for Thai Visitors | คู่มือบังกลาเทศ",
  description:
    "Safe food, water, hospitals, airlines and travel tips for Thai expats in Bangladesh. คู่มือท่องเที่ยวบังกลาเทศสำหรับคนไทย",
  keywords:
    "bangladesh travel guide, dhaka thai expat, cox bazar, bangladesh safety",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${sarabun.variable}`}>
      <body className="font-[var(--font-inter)] min-h-screen bg-[#FAFAFA]">
        <LanguageProvider>
          <Navbar />
          <main className="pb-20">{children}</main>
          <EmergencyBar />
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
