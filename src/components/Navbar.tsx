"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/estate-planning", label: "Estate Planning" },
  { href: "/probate", label: "Probate" },
  { href: "/trust-administration", label: "Trust Administration" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? "bg-[var(--color-navy)]/95 backdrop-blur-md shadow-lg" : "bg-transparent"}`}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex flex-col">
          <span className={`text-xl font-bold font-[family-name:var(--font-playfair)] transition-colors duration-300 ${scrolled ? "text-[var(--color-gold)]" : "text-white"}`}>
            Stephen E. Grant
          </span>
          <span className={`text-xs tracking-[0.2em] uppercase transition-colors duration-300 ${scrolled ? "text-stone-300" : "text-white/70"}`}>
            Attorney at Law
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-6">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={`text-sm font-medium transition-colors duration-300 hover:text-[var(--color-gold)] ${scrolled ? "text-stone-200" : "text-white/90"}`}>
              {l.label}
            </Link>
          ))}
          <a href="tel:2135451331" className="ml-2 bg-[var(--color-gold)] hover:bg-[var(--color-gold-light)] text-[var(--color-navy)] px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 hover:scale-105">
            (213) 545-1331
          </a>
        </div>

        <button onClick={() => setOpen(!open)} className={`lg:hidden text-2xl transition-colors ${scrolled ? "text-white" : "text-white"}`}>
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-[var(--color-navy)] border-t border-white/10 px-6 py-4 flex flex-col gap-3">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-stone-200 hover:text-[var(--color-gold)] transition-colors py-1">
              {l.label}
            </Link>
          ))}
          <a href="tel:2135451331" className="bg-[var(--color-gold)] text-[var(--color-navy)] px-5 py-2.5 rounded-lg text-sm font-semibold text-center mt-2">
            (213) 545-1331
          </a>
        </div>
      )}
    </nav>
  );
}
