interface PageHeroProps {
  title: string;
  subtitle?: string;
}

export default function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <section className="relative pt-32 pb-20 bg-[var(--color-navy)] overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-navy-dark)] via-[var(--color-navy)] to-[var(--color-navy-light)] opacity-90" />
      <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+CjxyZWN0IHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgZmlsbD0ibm9uZSIvPgo8cGF0aCBkPSJNMCAzMGgzME0zMCAwdjMwIiBzdHJva2U9IiNjOWE4NGMiIHN0cm9rZS13aWR0aD0iMC41Ii8+Cjwvc3ZnPg==')]" />
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="w-16 h-0.5 bg-[var(--color-gold)] mx-auto mb-6" />
        <h1 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-playfair)] text-white mb-4 animate-fade-in-up">
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg text-stone-300 animate-fade-in-up delay-200">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
