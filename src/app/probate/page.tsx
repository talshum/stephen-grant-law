import Link from "next/link";
import PageHero from "@/components/PageHero";

export default function Probate() {
  return (
    <main>
      <PageHero title="Probate" subtitle="Guiding You Through Every Step" />

      <section className="py-20 px-6 bg-[var(--color-cream)]">
        <div className="max-w-3xl mx-auto">
          <p className="text-lg text-stone-600 leading-relaxed mb-6">
            Probate is the court-supervised process that involves the administration of a decedent&apos;s estate. The court oversees payment of liabilities and the distribution of assets. Unfortunately, probate is an expensive, time-consuming, highly public and often frustrating process, made all the more difficult by the grief that accompanies the loss of a loved one.
          </p>
          <p className="text-lg text-stone-600 leading-relaxed mb-6">
            While much of Stephen Grant&apos;s practice is devoted to helping clients avoid probate entirely, the Law Office of Stephen E. Grant can guide you through the legal complexities of probate with compassion and understanding.
          </p>
          <p className="text-lg text-stone-600 leading-relaxed mb-6">
            Stephen Grant prides himself on offering effective probate representation that guides clients step-by-step from beginning of the case until the end. Even in situations where disputes or conflicts arise — including intra-family disputes, will contests, allegations of estate mismanagement or other claims — the Law Office of Stephen E. Grant is ready to step in and provide effective counsel.
          </p>
        </div>
      </section>

      {/* Pro-Per Rescue */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="bg-[var(--color-navy)] rounded-2xl p-10 text-center">
            <h2 className="text-2xl md:text-3xl font-bold font-[family-name:var(--font-playfair)] text-white mb-6">
              Rescuing the Pro-Per Petitioner
            </h2>
            <p className="text-stone-300 leading-relaxed mb-4">
              Finalizing an individual&apos;s affairs and distributing assets can be a complicated process. People make the mistake of either handling these matters on their own or going to a paralegal or document preparer. This can result in costly errors and delays if the matters are not handled appropriately.
            </p>
            <p className="text-[var(--color-gold)] font-semibold text-lg mt-6">
              Stephen Grant will pick up your probate in the middle and help you close the estate.
            </p>
          </div>
        </div>
      </section>

      {/* Dying Without a Will & Small Estate */}
      <section className="py-20 px-6 bg-[var(--color-cream)]">
        <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-8 border border-stone-200/60">
            <h3 className="text-xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-4">
              Dying Without a Will
            </h3>
            <p className="text-stone-600 leading-relaxed">
              When an individual dies without a will, the state assumes responsibility for administering his or her estate. Dying without a will is known as dying &quot;intestate.&quot; Family members may have limited power in determining how the estate is distributed. For high-value estates, it is advisable to speak to a probate attorney about possible legal options.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 border border-stone-200/60">
            <h3 className="text-xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-4">
              Small-Estate Administration
            </h3>
            <p className="text-stone-600 leading-relaxed">
              In certain circumstances, a decedent&apos;s personal property may be transferred to the &quot;successors&quot; without the need to open a probate. If the requirements of sections 13100-13115 of the California Probate Code are met, the successors will be able to take title without the arduous probate process. Stephen Grant can execute and notarize a Small Estate Affidavit for you.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-[var(--color-navy)]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold font-[family-name:var(--font-playfair)] text-white mb-6">
            Free Consultation With a Los Angeles Probate Lawyer
          </h2>
          <p className="text-stone-300 text-lg leading-relaxed mb-10">
            Contact us now to have the Law Office of Stephen E. Grant probate your loved one&apos;s estate, or ask whether a simpler small-estate administration would be all that is required.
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
