import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-navy-dark)] text-stone-300">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-gold)] mb-4">
              Stephen E. Grant
            </h3>
            <p className="text-stone-400 text-sm leading-relaxed">
              Providing compassionate, personalized estate planning, probate, and trust administration services for Southern California families.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Practice Areas</h4>
            <div className="flex flex-col gap-2">
              <Link href="/estate-planning" className="text-stone-400 hover:text-[var(--color-gold)] transition-colors text-sm">Estate Planning</Link>
              <Link href="/probate" className="text-stone-400 hover:text-[var(--color-gold)] transition-colors text-sm">Probate</Link>
              <Link href="/trust-administration" className="text-stone-400 hover:text-[var(--color-gold)] transition-colors text-sm">Trust Administration</Link>
              <Link href="/contact" className="text-stone-400 hover:text-[var(--color-gold)] transition-colors text-sm">Contact Us</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Free Consultation</h4>
            <a href="tel:2135451331" className="text-[var(--color-gold)] text-2xl font-bold font-[family-name:var(--font-playfair)] hover:text-[var(--color-gold-light)] transition-colors">
              (213) 545-1331
            </a>
            <p className="text-stone-400 text-sm mt-3">Los Angeles, California</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <p className="text-stone-500 text-xs leading-relaxed">
            © {new Date().getFullYear()} The Law Office of Stephen E. Grant. All Rights Reserved. The information on this website is for information purposes only. Nothing on this site should be taken as legal advice for any individual case or situation. This information is not intended to create, and receipt or viewing does not constitute, an attorney-client relationship.
          </p>
        </div>
      </div>
    </footer>
  );
}
