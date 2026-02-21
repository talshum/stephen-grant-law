import Link from "next/link";
import ServiceCard from "@/components/ServiceCard";

export default function Home() {
  return (
    <main>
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
            Comprehensive Estate Planning for Southern California Clients
          </p>
          <p className="text-stone-400 mb-10 max-w-xl mx-auto animate-fade-in-up delay-300">
            Compassionate, personalized professional services in estate planning, trust administration, and probate.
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

        {/* Scroll indicator */}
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

      {/* About */}
      <section className="py-24 px-6 bg-[var(--color-cream)]">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="w-12 h-0.5 bg-[var(--color-gold)] mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-6">
              Your Lawyer for Life
            </h2>
            <p className="text-stone-600 leading-relaxed mb-4">
              The Law Office of Stephen E. Grant provides compassionate, personalized and well thought out professional services in estate planning, trust administration and probate.
            </p>
            <p className="text-stone-600 leading-relaxed mb-4">
              As a client, you will receive personalized-service and individual attention from Estate Planning Attorney Stephen Grant, who carefully tailors his professional advice to his clients&apos; unique situations.
            </p>
            <p className="text-stone-600 leading-relaxed mb-6">
              The Law Office of Stephen E. Grant offers <strong className="text-[var(--color-navy)]">flat fee prices, packaged rates and low hourly billing</strong>. Stephen Grant will travel to your home or hospital if your schedule or situation does not permit an office visit.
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
      <section className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="w-12 h-0.5 bg-[var(--color-gold)] mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-4">
              Practice Areas
            </h2>
            <p className="text-stone-500 max-w-2xl mx-auto">
              Comprehensive legal services to protect you, your family, and your legacy.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <ServiceCard
              icon="📋"
              title="Estate Planning"
              description="Customized estate plans to protect yourself, preserve your assets, and provide for your loved ones. Wills, trusts, powers of attorney, and more."
              href="/estate-planning"
            />
            <ServiceCard
              icon="🏛️"
              title="Probate"
              description="Compassionate guidance through the probate process, from filing petitions to final distribution. Including small-estate administration."
              href="/probate"
            />
            <ServiceCard
              icon="🔒"
              title="Trust Administration"
              description="Expert administration of trust estates with sensitivity and efficiency, ensuring your loved one's wishes are carried out."
              href="/trust-administration"
            />
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-6 bg-[var(--color-navy)]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="w-12 h-0.5 bg-[var(--color-gold)] mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-playfair)] text-white mb-4">
              Why Choose Stephen Grant?
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: "Personalized Attention", desc: "Every client receives individual attention. Stephen Grant personally handles your case from start to finish." },
              { title: "Affordable & Transparent", desc: "Flat fee prices, packaged rates, and low hourly billing. No surprises — you'll know the cost upfront." },
              { title: "Convenient Meetings", desc: "Stephen Grant will travel to your home or hospital if your schedule or situation does not permit an office visit." },
              { title: "Comprehensive Service", desc: "From estate planning document preparation to probate representation, trust administration, and related litigation." },
            ].map((item, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-[var(--color-gold)]/30 transition-all duration-500">
                <h3 className="text-lg font-bold text-[var(--color-gold)] mb-3">{item.title}</h3>
                <p className="text-stone-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-[var(--color-cream)]">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-12 h-0.5 bg-[var(--color-gold)] mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-6">
            Schedule Your Free Consultation
          </h2>
          <p className="text-stone-500 text-lg mb-10">
            Call today to discuss your legal concerns with Stephen Grant. It&apos;s easier and less expensive than you may think.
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
