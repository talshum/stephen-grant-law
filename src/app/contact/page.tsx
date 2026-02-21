"use client";
import { useState } from "react";
import Script from "next/script";
import PageHero from "@/components/PageHero";

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact the Law Office of Stephen E. Grant",
  description: "Contact Los Angeles estate planning attorney Stephen E. Grant for a free consultation about estate planning, probate, or trust administration. Call (213) 545-1331.",
  url: "https://www.stephengrantlaw.com/contact",
  mainEntity: {
    "@type": "LegalService",
    name: "Law Office of Stephen E. Grant",
    telephone: "+1-213-545-1331",
    address: { "@type": "PostalAddress", addressLocality: "Los Angeles", addressRegion: "CA", addressCountry: "US" },
  },
};

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main>
      <Script id="schema-contact" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }} />

      <PageHero title="Contact Us" subtitle="Schedule Your Free Estate Planning Consultation in Los Angeles" />

      <section className="py-20 px-6 bg-[var(--color-cream)]">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-2xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-6">
              Send Us a Message
            </h2>
            {submitted ? (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-10 text-center">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-xl font-bold text-green-800 mb-2">Message Sent!</h3>
                <p className="text-green-700">Thank you for reaching out. Stephen Grant will respond to your inquiry shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-[var(--color-navy)] mb-2">Full Name *</label>
                  <input id="name" name="name" type="text" required autoComplete="name" className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-[var(--color-gold)] focus:ring-2 focus:ring-[var(--color-gold)]/20 outline-none transition-all bg-white" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-[var(--color-navy)] mb-2">Email *</label>
                  <input id="email" name="email" type="email" required autoComplete="email" className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-[var(--color-gold)] focus:ring-2 focus:ring-[var(--color-gold)]/20 outline-none transition-all bg-white" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-[var(--color-navy)] mb-2">Phone</label>
                  <input id="phone" name="phone" type="tel" autoComplete="tel" className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-[var(--color-gold)] focus:ring-2 focus:ring-[var(--color-gold)]/20 outline-none transition-all bg-white" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-[var(--color-navy)] mb-2">How Can We Help? *</label>
                  <textarea id="message" name="message" required rows={5} className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-[var(--color-gold)] focus:ring-2 focus:ring-[var(--color-gold)]/20 outline-none transition-all bg-white resize-none" />
                </div>
                <button type="submit" className="w-full bg-[var(--color-gold)] hover:bg-[var(--color-gold-light)] text-[var(--color-navy)] py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-[var(--color-gold)]/20">
                  Send Message
                </button>
                <p className="text-stone-400 text-xs leading-relaxed">
                  Use of this form for communication with our office does not establish an attorney-client relationship. Confidential information should not be sent through this form.
                </p>
              </form>
            )}
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-6">
                Get In Touch With Our Los Angeles Office
              </h2>
              <p className="text-stone-600 leading-relaxed mb-6">
                Contact the Law Office of Stephen E. Grant to ask a question about your estate planning, probate, or trust administration matter. Or call to schedule your free consultation.
              </p>
            </div>

            <div className="bg-[var(--color-navy)] rounded-2xl p-8">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[var(--color-gold)]/10 flex items-center justify-center text-xl">📞</div>
                  <div>
                    <p className="text-stone-400 text-sm">Call for Free Consultation</p>
                    <a href="tel:2135451331" className="text-[var(--color-gold)] text-xl font-bold font-[family-name:var(--font-playfair)] hover:text-[var(--color-gold-light)] transition-colors">
                      (213) 545-1331
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[var(--color-gold)]/10 flex items-center justify-center text-xl">📍</div>
                  <div>
                    <p className="text-stone-400 text-sm">Location</p>
                    <p className="text-white font-medium">Los Angeles, California</p>
                    <p className="text-stone-400 text-sm">Serving all of Southern California</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[var(--color-gold)]/10 flex items-center justify-center text-xl">🏠</div>
                  <div>
                    <p className="text-stone-400 text-sm">Home & Hospital Visits</p>
                    <p className="text-white font-medium">Available throughout Southern California</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[var(--color-gold)]/10 border border-[var(--color-gold)]/20 rounded-2xl p-6 text-center">
              <p className="text-[var(--color-navy)] font-semibold mb-1">💡 Free Initial Consultation</p>
              <p className="text-stone-600 text-sm">
                Call today to discuss your legal concerns with Stephen Grant. All initial consultations are complimentary with no obligation.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
