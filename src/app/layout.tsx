import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "Law Office of Stephen E. Grant | Los Angeles Estate Planning Attorney",
  description: "Comprehensive estate planning, probate, and trust administration services for Southern California clients. Call (213) 545-1331 for a free consultation.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-[var(--color-cream)] text-[var(--color-navy)] font-[family-name:var(--font-inter)] antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
