import Link from "next/link";
import Script from "next/script";
import PageHero from "@/components/PageHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Los Angeles Probate Attorney | Probate Lawyer in LA",
  description: "Los Angeles probate attorney Stephen E. Grant provides compassionate probate representation, small estate administration, and pro-per rescue services. Free consultation: (213) 545-1331.",
  alternates: { canonical: "https://www.stephengrantlaw.com/probate" },
  openGraph: {
    title: "Los Angeles Probate Attorney | Stephen E. Grant",
    description: "Expert probate representation in LA courts. Small estate administration. Will contests. Free consultation.",
    url: "https://www.stephengrantlaw.com/probate",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Probate Services in Los Angeles",
  provider: { "@id": "https://www.stephengrantlaw.com/#organization" },
  serviceType: "Probate Administration",
  areaServed: { "@type": "City", name: "Los Angeles" },
  description: "Full probate representation in Los Angeles courts including petition filing, estate administration, will contests, small estate administration under California Probate Code sections 13100-13115, and pro-per rescue services.",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much does probate cost in Los Angeles?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Probate costs in Los Angeles include court filing fees, attorney fees (set by California statute as a percentage of estate value), publication fees, and appraisal costs. The Law Office of Stephen E. Grant offers transparent pricing and a free consultation to discuss your specific situation. Call (213) 545-1331.",
      },
    },
    {
      "@type": "Question",
      name: "Can I avoid probate in California?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. A revocable living trust is the most common way to avoid probate in California. For small estates meeting the requirements of California Probate Code sections 13100-13115, a small estate affidavit may allow you to transfer assets without probate. Stephen E. Grant can help determine the best approach for your situation.",
      },
    },
    {
      "@type": "Question",
      name: "What happens when someone dies without a will in California?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "When someone dies without a will in California (known as dying intestate), California's intestate succession laws determine how the estate is distributed. Generally, the estate passes to the surviving spouse and/or children. The court will appoint an administrator to manage the process.",
      },
    },
  ],
};

export default function Probate() {
  return (
    <main>
      <Script id="schema-service-probate" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <Script id="schema-faq-probate" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <PageHero title="Probate Attorney in Los Angeles" subtitle="Compassionate Guidance Through the Probate Process" />

      <section className="py-20 px-6 bg-[var(--color-cream)]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-6">
            Understanding Probate in Los Angeles
          </h2>
          <p className="text-lg text-stone-600 leading-relaxed mb-6">
            Probate is the court-supervised process that involves the administration of a decedent&apos;s estate. The court oversees payment of liabilities and the distribution of assets. Unfortunately, probate is an expensive, time-consuming, highly public, and often frustrating process, made all the more difficult by the grief that accompanies the loss of a loved one.
          </p>
          <p className="text-lg text-stone-600 leading-relaxed mb-6">
            While much of Stephen Grant&apos;s practice is devoted to helping clients avoid probate entirely through proper estate planning, the Law Office of Stephen E. Grant can guide you through the legal complexities of probate with compassion and understanding.
          </p>
          <p className="text-lg text-stone-600 leading-relaxed mb-6">
            Stephen Grant prides himself on offering effective probate representation that guides clients step-by-step from beginning of the case until the end. Even in situations where disputes or conflicts arise — including intra-family disputes, will contests, allegations of estate mismanagement, or other claims — the Law Office of Stephen E. Grant is ready to provide effective counsel.
          </p>

          {/* Probate services list */}
          <div className="mt-12 w-12 h-0.5 bg-[var(--color-gold)] mb-8" />
          <h2 className="text-2xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-6">
            Probate Services We Handle in Los Angeles
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              "Probate petition filing",
              "Estate administration",
              "Will contests & disputes",
              "Creditor claims",
              "Real property transfers",
              "Final accounting & distribution",
              "Intra-family disputes",
              "Small estate administration",
              "Pro-per rescue services",
              "Estate tax matters",
            ].map((s, i) => (
              <div key={i} className="flex items-center gap-3 bg-white rounded-lg p-4 border border-stone-200/60">
                <div className="w-2 h-2 rounded-full bg-[var(--color-gold)] flex-shrink-0" />
                <span className="text-stone-600">{s}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pro-Per Rescue */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <article className="bg-[var(--color-navy)] rounded-2xl p-10">
            <h2 className="text-2xl md:text-3xl font-bold font-[family-name:var(--font-playfair)] text-white mb-6 text-center">
              Rescuing the Pro-Per Petitioner: Picking Up Your Probate in the Middle
            </h2>
            <p className="text-stone-300 leading-relaxed mb-4">
              Finalizing an individual&apos;s affairs and distributing assets can be a complicated process. People make the mistake of either handling these matters on their own or going to a paralegal or document preparer. This can result in costly errors and delays if the matters are not handled appropriately according to the relevant rules and laws.
            </p>
            <p className="text-[var(--color-gold)] font-semibold text-lg mt-6 text-center">
              Stephen Grant will pick up your probate in the middle and help you close the estate.
            </p>
          </article>
        </div>
      </section>

      {/* Intestate & Small Estate */}
      <section className="py-20 px-6 bg-[var(--color-cream)]">
        <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-8">
          <article className="bg-white rounded-2xl p-8 border border-stone-200/60">
            <h3 className="text-xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-4">
              Dying Without a Will in California
            </h3>
            <p className="text-stone-600 leading-relaxed">
              When an individual dies without a will (known as dying &quot;intestate&quot;), the state assumes responsibility for administering the estate. Family members may have limited power in determining how the estate is distributed. For high-value estates, it is essential to speak to a probate attorney about your legal options. California&apos;s intestate succession laws will determine distribution based on family relationships.
            </p>
          </article>
          <article className="bg-white rounded-2xl p-8 border border-stone-200/60">
            <h3 className="text-xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-4">
              Small-Estate Administration in California
            </h3>
            <p className="text-stone-600 leading-relaxed">
              In certain circumstances, a decedent&apos;s personal property may be transferred to successors without opening a probate. If the estate meets the requirements of California Probate Code sections 13100-13115, successors can take title without the arduous probate process. The Law Office of Stephen E. Grant can execute and notarize a Small Estate Affidavit for you.
            </p>
          </article>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-[var(--color-navy)]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold font-[family-name:var(--font-playfair)] text-white mb-6">
            Free Consultation With a Los Angeles Probate Lawyer
          </h2>
          <p className="text-stone-300 text-lg leading-relaxed mb-10">
            Contact us now to have the Law Office of Stephen E. Grant handle your probate matter, or ask whether a simpler small-estate administration is all that&apos;s required.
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
