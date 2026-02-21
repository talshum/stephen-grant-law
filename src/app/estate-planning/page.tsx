import Link from "next/link";
import Script from "next/script";
import PageHero from "@/components/PageHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Estate Planning Attorney Los Angeles | Wills, Trusts & Powers of Attorney",
  description: "Los Angeles estate planning attorney Stephen E. Grant creates customized wills, living trusts, powers of attorney, and healthcare directives. Flat fee pricing. Free consultation: (213) 545-1331.",
  alternates: { canonical: "https://www.stephengrantlaw.com/estate-planning" },
  openGraph: {
    title: "Estate Planning Attorney Los Angeles | Stephen E. Grant",
    description: "Affordable, customized estate plans for LA families. Wills, trusts, powers of attorney. Flat fees. Free consultation.",
    url: "https://www.stephengrantlaw.com/estate-planning",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Estate Planning Services in Los Angeles",
  provider: { "@id": "https://www.stephengrantlaw.com/#organization" },
  serviceType: "Estate Planning",
  areaServed: { "@type": "City", name: "Los Angeles" },
  description: "Comprehensive estate planning services including wills, living trusts, powers of attorney, healthcare directives, guardianship designations, special needs trusts, and business succession planning for Los Angeles and Southern California clients.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    description: "Free initial consultation",
  },
};

export default function EstatePlanning() {
  const benefits = [
    { icon: "🏥", title: "Disability & Incapacity Protection", text: "Include instructions for your care and financial management if you become disabled or incapacitated through powers of attorney and healthcare directives." },
    { icon: "👶", title: "Guardian Designation for Children", text: "Name a guardian to care for your minor children, ensuring they are raised by someone you trust if something happens to you." },
    { icon: "💰", title: "Tax & Cost Minimization", text: "Minimize estate taxes, court costs, and unnecessary legal fees through strategic planning, potentially saving your family thousands of dollars." },
    { icon: "🤲", title: "Special Needs Planning", text: "Provide for family members with special needs without disrupting government benefits through specially designed trusts." },
    { icon: "🏢", title: "Business Succession Planning", text: "Enable the successful transfer of your business at your retirement, disability, or death with a comprehensive succession plan." },
    { icon: "☮️", title: "Peace of Mind", text: "Most importantly, give you the peace of mind that your wishes will be carried out exactly as you intend." },
  ];

  return (
    <main>
      <Script
        id="schema-service-ep"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <PageHero title="Estate Planning Attorney in Los Angeles" subtitle="Protecting Your Family's Future With Customized Estate Plans" />

      {/* Intro — AI-citable clear paragraphs */}
      <section className="py-20 px-6 bg-[var(--color-cream)]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-6">
            Why Every Californian Needs an Estate Plan
          </h2>
          <p className="text-lg text-stone-600 leading-relaxed mb-6">
            No matter what your age or how much wealth you have accumulated, you need an estate plan to protect yourself, preserve your assets, and provide for your loved ones. The Law Office of Stephen E. Grant will work with you to customize an affordable and reliable estate plan that meets your specific needs.
          </p>
          <p className="text-lg text-stone-600 leading-relaxed mb-6">
            Without an estate plan, California law determines who receives your assets, who makes medical decisions for you if you&apos;re incapacitated, and who cares for your minor children. Only a customized estate plan can ensure that your estate is given to the people and organizations you care about most.
          </p>

          <div className="w-12 h-0.5 bg-[var(--color-gold)] mb-8 mt-12" />
          <h2 className="text-2xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-8">
            What Your Estate Plan Can Do for You
          </h2>

          <div className="grid gap-4">
            {benefits.map((b, i) => (
              <article key={i} className="flex items-start gap-4 bg-white rounded-xl p-6 border border-stone-200/60 hover:shadow-md hover:border-[var(--color-gold)]/20 transition-all duration-300">
                <span className="text-3xl flex-shrink-0 mt-0.5">{b.icon}</span>
                <div>
                  <h3 className="font-semibold text-[var(--color-navy)] mb-1">{b.title}</h3>
                  <p className="text-stone-600 leading-relaxed">{b.text}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Additional SEO-rich content */}
          <div className="mt-16">
            <div className="w-12 h-0.5 bg-[var(--color-gold)] mb-8" />
            <h2 className="text-2xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-6">
              Estate Planning Documents We Prepare
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { name: "Revocable Living Trusts", desc: "Avoid probate and maintain privacy with a living trust that can be modified during your lifetime." },
                { name: "Last Will & Testament", desc: "Ensure your assets are distributed according to your wishes and name guardians for minor children." },
                { name: "Durable Power of Attorney", desc: "Designate someone to manage your financial affairs if you become incapacitated." },
                { name: "Healthcare Directive", desc: "Specify your medical treatment preferences and appoint a healthcare agent." },
                { name: "Pour-Over Will", desc: "Works with your trust to capture any assets not yet transferred to the trust." },
                { name: "Special Needs Trust", desc: "Provide for a disabled family member without affecting their eligibility for government benefits." },
              ].map((doc, i) => (
                <div key={i} className="bg-white rounded-lg p-5 border border-stone-200/60">
                  <h3 className="font-semibold text-[var(--color-navy)] mb-1 text-sm">{doc.name}</h3>
                  <p className="text-stone-500 text-sm leading-relaxed">{doc.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-[var(--color-navy)]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold font-[family-name:var(--font-playfair)] text-white mb-6">
            Begin Planning Your Estate Today
          </h2>
          <p className="text-stone-300 text-lg leading-relaxed mb-10">
            The Law Office of Stephen E. Grant is here to help. It&apos;s easier and less expensive than you may think to have an estate plan customized to best protect you and your family. Call for your free consultation today.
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
