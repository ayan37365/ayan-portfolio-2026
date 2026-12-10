import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import AtmosphericFX from "@/components/AtmosphericFX";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ayan Saha — Creative Engineer & Full-Stack Architect",
  description:
    "Full-stack products, PyTorch ML pipelines, and audited Web3 systems built with editorial typography and kinetic craft.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-full font-sans relative antialiased bg-[#f8f7f2] text-[#111110] selection:bg-[#f4eb82] selection:text-[#111110]">
        <Preloader />
        <AtmosphericFX />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
