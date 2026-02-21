import Link from "next/link";
import PageHero from "@/components/PageHero";

export default function TrustAdministration() {
  return (
    <main>
      <PageHero title="Trust Administration" subtitle="Honoring Your Loved One's Wishes" />

      <section className="py-20 px-6 bg-[var(--color-cream)]">
        <div className="max-w-3xl mx-auto">
          <p className="text-lg text-stone-600 leading-relaxed mb-6">
            Losing a loved one is difficult enough; the last thing your family needs is the added stress of making important financial and legal decisions while in mourning. At the Law Office of Stephen E. Grant, we have the experience and compassion necessary to make the estate and trust administration process as efficient and stress-free as possible.
          </p>
          <p className="text-lg text-stone-600 leading-relaxed mb-6">
            Trust administration is a necessary process that occurs after the death of either one or both settlors. To protect the successor trustees, there are many things that must be done to ensure proper administration. Fortunately, working with an attorney for trust administration is a straightforward process that will give the successor trustees a great peace of mind throughout the administration.
          </p>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="bg-[var(--color-cream)] rounded-2xl p-10 border border-stone-200/60">
            <div className="w-12 h-0.5 bg-[var(--color-gold)] mb-6" />
            <h2 className="text-2xl md:text-3xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-6">
              Helping You Through Every Step of the Trust Administration Process
            </h2>
            <p className="text-stone-600 leading-relaxed mb-6">
              Stephen Grant will guide you through the administration of your loved one&apos;s trust estate with great sensitivity and efficiency. Stephen Grant&apos;s goal is to ensure that your loved one&apos;s last wishes are carried out.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mt-8">
              {[
                "Notification of beneficiaries and heirs",
                "Asset inventory and valuation",
                "Payment of debts and obligations",
                "Tax filings and compliance",
                "Distribution to beneficiaries",
                "Final accounting and closure",
              ].map((step, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[var(--color-gold)]/10 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-[var(--color-gold)]" />
                  </div>
                  <span className="text-stone-600 text-sm">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-[var(--color-navy)]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold font-[family-name:var(--font-playfair)] text-white mb-6">
            Need Help Administering a Trust?
          </h2>
          <p className="text-stone-300 text-lg leading-relaxed mb-10">
            Call the Law Office of Stephen E. Grant today if you need assistance administering a loved one&apos;s trust, or contact us to ask Stephen Grant a question.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:2135451331" className="bg-[var(--color-gold)] hover:bg-[var(--color-gold-light)] text-[var(--color-navy)] px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 hover:scale-105">
              Call (213) 545-1331
            </a>
            <Link href="/contact" className="border-2 border-white/20 hover:border-[var(--color-gold)]/50 text-white px-8 py-4 rounded-xl text-lg font-medium transition-all duration-300 hover:scale-105">
              Ask a Question
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
