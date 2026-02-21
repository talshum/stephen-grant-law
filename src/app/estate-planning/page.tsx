import Link from "next/link";
import PageHero from "@/components/PageHero";

export default function EstatePlanning() {
  const benefits = [
    { icon: "🏥", text: "Include instructions for your care if you become disabled or incapacitated" },
    { icon: "👶", text: "Name a guardian to care for your minor children" },
    { icon: "💰", text: "Minimize taxes, court costs, and unnecessary legal fees" },
    { icon: "🤲", text: "Provide for family members with special needs without disrupting government benefits" },
    { icon: "🏢", text: "Enable the successful transfer of your business at your retirement, disability or death" },
    { icon: "☮️", text: "Most importantly, give you the peace of mind that your wishes will be carried out" },
  ];

  return (
    <main>
      <PageHero title="Estate Planning" subtitle="Protecting Your Family's Future" />

      <section className="py-20 px-6 bg-[var(--color-cream)]">
        <div className="max-w-3xl mx-auto">
          <p className="text-lg text-stone-600 leading-relaxed mb-6">
            No matter what your age or how much wealth you have accumulated, you need an estate plan to protect yourself, preserve your assets, and provide for your loved ones. The Law Office of Stephen E. Grant will work with you to customize an affordable and reliable estate plan that meets your needs.
          </p>
          <p className="text-lg text-stone-600 leading-relaxed mb-12">
            In the end, only a customized estate plan can ensure that your estate is given to the people and organizations you care about most.
          </p>

          <div className="w-12 h-0.5 bg-[var(--color-gold)] mb-8" />
          <h2 className="text-2xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-8">
            Your Estate Plan Can:
          </h2>

          <div className="grid gap-4">
            {benefits.map((b, i) => (
              <div key={i} className="flex items-start gap-4 bg-white rounded-xl p-5 border border-stone-200/60 hover:shadow-md hover:border-[var(--color-gold)]/20 transition-all duration-300">
                <span className="text-2xl flex-shrink-0 mt-0.5">{b.icon}</span>
                <p className="text-stone-600 leading-relaxed">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-[var(--color-navy)]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold font-[family-name:var(--font-playfair)] text-white mb-6">
            Begin Planning For Your Estate Today
          </h2>
          <p className="text-stone-300 text-lg leading-relaxed mb-10">
            The Law Office of Stephen E. Grant is here to help. It&apos;s easier and less expensive than you may think to have an estate plan customized to best help you and your family.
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
