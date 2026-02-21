"use client";
import { useState } from "react";
import PageHero from "@/components/PageHero";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main>
      <PageHero title="Contact Us" subtitle="Schedule Your Free Consultation" />

      <section className="py-20 px-6 bg-[var(--color-cream)]">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16">
          {/* Form */}
          <div>
            {submitted ? (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-10 text-center">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-xl font-bold text-green-800 mb-2">Message Sent!</h3>
                <p className="text-green-700">Thank you for reaching out. Stephen Grant will respond to your inquiry shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-[var(--color-navy)] mb-2">Full Name *</label>
                  <input type="text" required className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-[var(--color-gold)] focus:ring-2 focus:ring-[var(--color-gold)]/20 outline-none transition-all bg-white" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[var(--color-navy)] mb-2">Email *</label>
                  <input type="email" required className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-[var(--color-gold)] focus:ring-2 focus:ring-[var(--color-gold)]/20 outline-none transition-all bg-white" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[var(--color-navy)] mb-2">Phone</label>
                  <input type="tel" className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-[var(--color-gold)] focus:ring-2 focus:ring-[var(--color-gold)]/20 outline-none transition-all bg-white" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[var(--color-navy)] mb-2">How Can We Help? *</label>
                  <textarea required rows={5} className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-[var(--color-gold)] focus:ring-2 focus:ring-[var(--color-gold)]/20 outline-none transition-all bg-white resize-none" />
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

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-6">
                Get In Touch
              </h3>
              <p className="text-stone-600 leading-relaxed mb-6">
                Contact us to ask a question about your matter, or call to schedule your free consultation with Stephen Grant.
              </p>
            </div>

            <div className="bg-[var(--color-navy)] rounded-2xl p-8">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[var(--color-gold)]/10 flex items-center justify-center text-xl">📞</div>
                  <div>
                    <p className="text-stone-400 text-sm">Call Us</p>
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
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[var(--color-gold)]/10 flex items-center justify-center text-xl">🏠</div>
                  <div>
                    <p className="text-stone-400 text-sm">Home & Hospital Visits</p>
                    <p className="text-white font-medium">Available upon request</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[var(--color-gold)]/10 border border-[var(--color-gold)]/20 rounded-2xl p-6 text-center">
              <p className="text-[var(--color-navy)] font-semibold mb-1">💡 Free Consultation</p>
              <p className="text-stone-600 text-sm">
                Call today to discuss your legal concerns. Initial consultations are complimentary.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
