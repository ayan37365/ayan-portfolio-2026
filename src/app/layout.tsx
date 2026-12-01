import type { Metadata } from "next";
import { Syne, JetBrains_Mono } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import AtmosphericFX from "@/components/AtmosphericFX";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ayan Saha | Creative Developer & Systems Architect",
  description:
    "Editorial WebGL portfolio showcasing high-conversion platforms, AI/ML engines, and decentralized protocols.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-full font-sans relative antialiased bg-[#130626] text-white selection:bg-white selection:text-[#190933]">
        <Preloader />
        <AtmosphericFX />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
