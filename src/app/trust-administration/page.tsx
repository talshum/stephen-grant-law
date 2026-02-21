import Link from "next/link";
import Script from "next/script";
import PageHero from "@/components/PageHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Trust Administration Attorney Los Angeles | Trust Lawyer LA",
  description: "Los Angeles trust administration attorney Stephen E. Grant guides successor trustees through every step of trust administration with compassion and efficiency. Free consultation: (213) 545-1331.",
  alternates: { canonical: "https://www.stephengrantlaw.com/trust-administration" },
  openGraph: {
    title: "Trust Administration Attorney Los Angeles | Stephen E. Grant",
    description: "Expert trust administration services in LA. Beneficiary notification, asset distribution, tax compliance. Free consultation.",
    url: "https://www.stephengrantlaw.com/trust-administration",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Trust Administration Services in Los Angeles",
  provider: { "@id": "https://www.stephengrantlaw.com/#organization" },
  serviceType: "Trust Administration",
  areaServed: { "@type": "City", name: "Los Angeles" },
  description: "Expert trust administration services including beneficiary notification, asset inventory and valuation, debt payment, tax compliance, distribution to beneficiaries, and final accounting for Los Angeles and Southern California clients.",
};

export default function TrustAdministration() {
  const steps = [
    { num: "01", title: "Notification of Beneficiaries & Heirs", desc: "California law requires formal notification to all trust beneficiaries and heirs within 60 days of the settlor's death." },
    { num: "02", title: "Asset Inventory & Valuation", desc: "Identify, locate, and appraise all trust assets including real property, bank accounts, investments, and personal property." },
    { num: "03", title: "Payment of Debts & Obligations", desc: "Pay outstanding debts, final expenses, and ongoing obligations of the trust estate before distribution." },
    { num: "04", title: "Tax Filings & Compliance", desc: "File the decedent's final income tax return and any required estate or trust tax returns with state and federal authorities." },
    { num: "05", title: "Distribution to Beneficiaries", desc: "Distribute trust assets to beneficiaries according to the trust terms, including funding sub-trusts if applicable." },
    { num: "06", title: "Final Accounting & Closure", desc: "Prepare a comprehensive final accounting of all trust transactions and formally close the trust administration." },
  ];

  return (
    <main>
      <Script id="schema-service-trust" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      <PageHero title="Trust Administration Attorney in Los Angeles" subtitle="Honoring Your Loved One's Wishes With Expert Guidance" />

      <section className="py-20 px-6 bg-[var(--color-cream)]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-6">
            What Is Trust Administration?
          </h2>
          <p className="text-lg text-stone-600 leading-relaxed mb-6">
            Losing a loved one is difficult enough; the last thing your family needs is the added stress of making important financial and legal decisions while in mourning. At the Law Office of Stephen E. Grant, we have the experience and compassion necessary to make the estate and trust administration process as efficient and stress-free as possible.
          </p>
          <p className="text-lg text-stone-600 leading-relaxed mb-6">
            Trust administration is a necessary legal process that occurs after the death of either one or both settlors (the people who created the trust). To protect the successor trustees from personal liability, there are many important steps that must be completed to ensure proper administration under California law.
          </p>
          <p className="text-lg text-stone-600 leading-relaxed">
            Fortunately, working with an experienced trust administration attorney is a straightforward process that will give the successor trustees great peace of mind throughout the administration.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="w-12 h-0.5 bg-[var(--color-gold)] mb-8" />
          <h2 className="text-2xl md:text-3xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-10">
            The Trust Administration Process in California
          </h2>
          <div className="space-y-6">
            {steps.map((step) => (
              <article key={step.num} className="flex gap-6 bg-[var(--color-cream)] rounded-xl p-6 border border-stone-200/60 hover:shadow-md hover:border-[var(--color-gold)]/20 transition-all duration-300">
                <div className="text-3xl font-bold text-[var(--color-gold)]/30 font-[family-name:var(--font-playfair)] flex-shrink-0 w-12">
                  {step.num}
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--color-navy)] mb-1">{step.title}</h3>
                  <p className="text-stone-600 leading-relaxed text-sm">{step.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why you need an attorney */}
      <section className="py-20 px-6 bg-[var(--color-cream)]">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl p-10 border border-stone-200/60">
            <h2 className="text-2xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-6">
              Why You Need a Trust Administration Attorney
            </h2>
            <p className="text-stone-600 leading-relaxed mb-4">
              Successor trustees have a fiduciary duty to the trust beneficiaries. Mistakes in trust administration can result in personal liability for the trustee. An experienced attorney ensures compliance with California trust law, proper tax filings, and smooth distribution of assets.
            </p>
            <p className="text-stone-600 leading-relaxed">
              Stephen Grant will guide you through the administration of your loved one&apos;s trust estate with great sensitivity and efficiency. His goal is to ensure that your loved one&apos;s last wishes are carried out while protecting you as trustee from potential liability.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-[var(--color-navy)]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold font-[family-name:var(--font-playfair)] text-white mb-6">
            Need Help Administering a Trust in Los Angeles?
          </h2>
          <p className="text-stone-300 text-lg leading-relaxed mb-10">
            Call the Law Office of Stephen E. Grant today if you need assistance administering a loved one&apos;s trust. Stephen Grant provides a free initial consultation to discuss your trust administration needs.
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
