import Link from "next/link";

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
  href: string;
}

export default function ServiceCard({ icon, title, description, href }: ServiceCardProps) {
  return (
    <Link href={href} className="group bg-white rounded-2xl p-8 shadow-sm border border-stone-200/60 hover:shadow-xl hover:shadow-[var(--color-navy)]/5 hover:-translate-y-2 transition-all duration-500">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold font-[family-name:var(--font-playfair)] text-[var(--color-navy)] mb-3 group-hover:text-[var(--color-gold)] transition-colors duration-300">
        {title}
      </h3>
      <p className="text-stone-500 leading-relaxed text-sm mb-4">{description}</p>
      <span className="text-[var(--color-gold)] font-semibold text-sm flex items-center gap-2 group-hover:gap-3 transition-all duration-300">
        Learn More <span>→</span>
      </span>
    </Link>
  );
}
