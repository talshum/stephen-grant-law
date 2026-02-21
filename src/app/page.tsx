import Link from "next/link";
import Script from "next/script";
import ServiceCard from "@/components/ServiceCard";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much does estate planning cost in Los Angeles?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The Law Office of Stephen E. Grant offers flat fee prices, packaged rates, and low hourly billing for estate planning services. Costs vary depending on the complexity of your estate plan. Call (213) 545-1331 for a free consultation to discuss pricing for your specific situation.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need an estate plan if I don't have a lot of money?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. No matter what your age or how much wealth you have accumulated, you need an estate plan to protect yourself, preserve your assets, and provide for your loved ones. An estate plan can include instructions for your care if you become disabled, name a guardian for minor children, and ensure your wishes are carried out.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between a will and a trust in California?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A will is a legal document that directs how your assets should be distributed after death, but it must go through probate court. A trust, particularly a revocable living trust, allows your assets to pass to beneficiaries without the costly and time-consuming probate process. Stephen E. Grant can help you determine which option is best for your situation.",
      },
    },
    {
      "@type": "Question",
      name: "How long does probate take in Los Angeles?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Probate in Los Angeles typically takes 12 to 18 months, though complex estates or contested cases can take longer. The Law Office of Stephen E. Grant guides clients through every step of the process. In some cases, a small-estate administration may be possible, which avoids the probate process entirely under California Probate Code sections 13100-13115.",
      },
    },
    {
      "@type": "Question",
      name: "Can Stephen Grant come to my home for estate planning?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Stephen Grant will travel to your home or hospital if your schedule or situation does not permit an office visit. This service is available throughout the Los Angeles and Southern California area.",
      },
    },
    {
      "@type": "Question",
      name: "What does an estate planning attorney do?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "An estate planning attorney helps you create a comprehensive plan to protect your assets, provide for your loved ones, and ensure your wishes are carried out. This includes preparing documents like wills, trusts, powers of attorney, and healthcare directives. They also help with trust administration after a death and probate representation.",
      },
    },
  ],
};

export default function Home() {
  return (
    <main>
      <Script
        id="schema-faq-home"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-navy-dark)] via-[var(--color-navy)] to-[#1e3a5f]" />
        <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+CjxyZWN0IHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgZmlsbD0ibm9uZSIvPgo8cGF0aCBkPSJNMCAzMGgzME0zMCAwdjMwIiBzdHJva2U9IiNjOWE4NGMiIHN0cm9rZS13aWR0aD0iMC41Ii8+Cjwvc3ZnPg==')]" />
        
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <div className="w-20 h-0.5 bg-[var(--color-gold)] mx-auto mb-8 animate-fade-in" />
          <p className="text-[var(--color-gold)] text-sm tracking-[0.3em] uppercase mb-4 animate-fade-in">
            Los Angeles Estate Planning Attorney
          </p>
          <h1 className="text-5xl md:text-7xl font-bold font-[family-name:var(--font-playfair)] text-white mb-6 animate-fade-in-up leading-tight">
            Law Office of<br />Stephen E. Grant
          </h1>
          <p className="text-lg md:text-xl text-stone-300 mb-4 max-w-2xl mx-auto animate-fade-in-up delay-200 leading-relaxed">
            Comprehensive Estate Planning, Probate &amp; Trust Administration for Southern California Clients
          </p>
          <p className="text-stone-400 mb-10 max-w-xl mx-auto animate-fade-in-up delay-300">
            Compassionate, personalized professional services with flat fee pricing and free consultations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-400">
            <a href="tel:2135451331" className="bg-[var(--color-gold)] hover:bg-[var(--color-gold-light)] text-[var(--color-navy)] px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[var(--color-gold)]/20">
              Free Consultation: (213) 545-1331
            </a>
            <Link href="/contact" className="border-2 border-white/20 hover:border-[var(--color-gold)]/50 text-white px-8 py-4 rounded-xl text-lg font-medium transition-all duration-300 hover:scale-105">
              Contact Us
            </Link>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-[var(--color-gold)] rounded-full" />
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-white border-b border-stone-200/60">
        <div className="max-w-5xl mx-auto px-6 py-8 flex flex-wrap justify-center gap-8 md:gap-16">
          {[
            { label: "Free Consultation", icon: "📞" },
            { label: "Flat Fee Pricing", icon: "💰" },
            { label: "Home & Hospital Visits", icon: "🏠" },
            { label: "Personalized Service", icon: "🤝" },
          ].map((b) => (
            <div key={b.label} className="flex items-center gap-3 text-[var(--color-navy)]">
              <span className="text-2xl">{b.icon}</span>
              <span className="font-semibold text-sm">{b.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* About — AI-optimized with clear, citable paragraphs */}
      <section className="py-24 px-6 bg-[var(--color-cream)]">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="w-12 h-0.5 bg-[var(--color-gold)] mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-6">
              Your Estate Planning Lawyer for Life in Los Angeles
            </h2>
            <p className="text-stone-600 leading-relaxed mb-4">
              Stephen E. Grant is a Los Angeles estate planning attorney who provides compassionate, personalized, and well-thought-out professional services in estate planning, trust administration, and probate for Southern California families.
            </p>
            <p className="text-stone-600 leading-relaxed mb-4">
              As a client, you will receive personalized service and individual attention from Attorney Stephen Grant, who carefully tailors his professional advice to each client&apos;s unique situation. Stephen Grant provides comprehensive estate planning services including estate planning document preparation, probate representation, trust administration, and related litigation.
            </p>
            <p className="text-stone-600 leading-relaxed mb-6">
              The Law Office of Stephen E. Grant offers <strong className="text-[var(--color-navy)]">flat fee prices, packaged rates, and low hourly billing</strong>. Stephen Grant will travel to your home or hospital if your schedule or situation does not permit an office visit.
            </p>
            <a href="tel:2135451331" className="inline-flex items-center gap-2 text-[var(--color-gold)] font-semibold hover:gap-3 transition-all duration-300">
              Schedule Your Free Consultation <span>→</span>
            </a>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-[var(--color-navy)] to-[var(--color-navy-light)] flex items-center justify-center border border-[var(--color-gold)]/10">
              <div className="text-center px-8">
                <div className="text-6xl mb-4">⚖️</div>
                <p className="text-[var(--color-gold)] font-[family-name:var(--font-playfair)] text-2xl font-bold mb-2">Stephen E. Grant</p>
                <p className="text-stone-400 text-sm">Estate Planning Attorney</p>
                <p className="text-stone-500 text-sm mt-1">Los Angeles, California</p>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-[var(--color-gold)]/10 rounded-full blur-3xl" />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-6 bg-white" id="services">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="w-12 h-0.5 bg-[var(--color-gold)] mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-4">
              Estate Planning Services in Los Angeles
            </h2>
            <p className="text-stone-500 max-w-2xl mx-auto">
              Comprehensive legal services to protect you, your family, and your legacy throughout Southern California.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <ServiceCard
              icon="📋"
              title="Estate Planning"
              description="Customized estate plans including wills, living trusts, powers of attorney, healthcare directives, and asset protection strategies for Los Angeles families."
              href="/estate-planning"
            />
            <ServiceCard
              icon="🏛️"
              title="Probate"
              description="Compassionate probate representation in Los Angeles courts, from petition filing to final distribution. Including small-estate administration and pro-per rescue."
              href="/probate"
            />
            <ServiceCard
              icon="🔒"
              title="Trust Administration"
              description="Expert trust administration services after the passing of a loved one, ensuring their wishes are carried out efficiently and with sensitivity."
              href="/trust-administration"
            />
          </div>
        </div>
      </section>

      {/* Why Choose — E-E-A-T signals */}
      <section className="py-24 px-6 bg-[var(--color-navy)]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="w-12 h-0.5 bg-[var(--color-gold)] mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-playfair)] text-white mb-4">
              Why Choose Stephen E. Grant as Your Estate Planning Attorney?
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: "Personalized Individual Attention", desc: "Every client receives direct, one-on-one attention from Attorney Stephen Grant — not a paralegal or assistant. He personally handles your case from the initial consultation through completion." },
              { title: "Affordable & Transparent Pricing", desc: "Flat fee prices, packaged rates, and low hourly billing with no hidden costs. You'll know exactly what your estate plan will cost before you commit." },
              { title: "Home & Hospital Visits Available", desc: "Can't make it to the office? Stephen Grant will travel to your home, hospital, or care facility anywhere in the Los Angeles and Southern California area." },
              { title: "Comprehensive Legal Services", desc: "From estate planning document preparation to probate representation in Los Angeles courts, trust administration, and related litigation — all under one roof." },
            ].map((item, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-[var(--color-gold)]/30 transition-all duration-500">
                <h3 className="text-lg font-bold text-[var(--color-gold)] mb-3">{item.title}</h3>
                <p className="text-stone-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section — visible on page for AI crawlers */}
      <section className="py-24 px-6 bg-white" id="faq">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <div className="w-12 h-0.5 bg-[var(--color-gold)] mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-4">
              Frequently Asked Questions About Estate Planning in Los Angeles
            </h2>
          </div>
          <div className="space-y-6">
            {[
              {
                q: "How much does estate planning cost in Los Angeles?",
                a: "The Law Office of Stephen E. Grant offers flat fee prices, packaged rates, and low hourly billing for estate planning services. Costs vary depending on the complexity of your estate plan. A basic estate plan including a will, power of attorney, and healthcare directive typically costs less than most people expect. Call (213) 545-1331 for a free consultation to discuss pricing.",
              },
              {
                q: "Do I need an estate plan if I don't have a lot of money?",
                a: "Yes. No matter what your age or how much wealth you have accumulated, you need an estate plan. An estate plan protects you if you become disabled, names a guardian for your minor children, minimizes taxes and court costs, provides for family members with special needs, and ensures your wishes are carried out.",
              },
              {
                q: "What is the difference between a will and a trust in California?",
                a: "A will directs how your assets are distributed after death but must go through Los Angeles probate court — an expensive and time-consuming process. A revocable living trust allows assets to pass to beneficiaries without probate, saving time and money. Stephen Grant can help determine which is right for your situation.",
              },
              {
                q: "How long does probate take in Los Angeles?",
                a: "Probate in Los Angeles typically takes 12 to 18 months, though complex estates or contested cases can take longer. In some cases, a small-estate administration under California Probate Code sections 13100-13115 can avoid probate entirely. The Law Office of Stephen E. Grant guides clients through every step.",
              },
              {
                q: "Can an estate planning attorney come to my home?",
                a: "Yes. Stephen E. Grant will travel to your home, hospital, or care facility if your schedule or health situation does not permit an office visit. This service is available throughout the Los Angeles and Southern California area at no additional charge.",
              },
              {
                q: "What does an estate planning attorney do?",
                a: "An estate planning attorney creates a comprehensive legal plan to protect your assets, provide for your loved ones, minimize taxes, and ensure your wishes are carried out. Services include preparing wills, living trusts, powers of attorney, healthcare directives, trust administration after a death, and probate representation.",
              },
            ].map((faq, i) => (
              <details key={i} className="group bg-[var(--color-cream)] rounded-xl border border-stone-200/60 overflow-hidden">
                <summary className="px-6 py-5 cursor-pointer font-semibold text-[var(--color-navy)] flex items-center justify-between hover:text-[var(--color-gold)] transition-colors">
                  <span>{faq.q}</span>
                  <span className="text-xl group-open:rotate-45 transition-transform duration-300">+</span>
                </summary>
                <div className="px-6 pb-5">
                  <p className="text-stone-600 leading-relaxed">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-[var(--color-cream)]">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-12 h-0.5 bg-[var(--color-gold)] mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-6">
            Schedule Your Free Estate Planning Consultation in Los Angeles
          </h2>
          <p className="text-stone-500 text-lg mb-10">
            Call today to discuss your estate planning, probate, or trust administration needs with Attorney Stephen Grant. It&apos;s easier and less expensive than you may think.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:2135451331" className="bg-[var(--color-gold)] hover:bg-[var(--color-gold-light)] text-[var(--color-navy)] px-10 py-5 rounded-xl text-xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[var(--color-gold)]/20 inline-block">
              (213) 545-1331
            </a>
            <Link href="/contact" className="border-2 border-[var(--color-navy)]/20 hover:border-[var(--color-gold)] text-[var(--color-navy)] px-10 py-5 rounded-xl text-xl font-medium transition-all duration-300 hover:scale-105 inline-block">
              Send a Message
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
