import { Quote } from "lucide-react";
import { useApp } from "@/src/lib/app-context";
import { TESTIMONIALS } from "@/src/data/site";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { Reveal } from "@/src/components/ui/Reveal";

export function Testimonials() {
  const { d, lang } = useApp();
  const items = TESTIMONIALS.filter((t) => import.meta.env.DEV || !t.isPlaceholder);
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="testimonials-title" className="section-pad border-t border-rule">
      <div className="wrap flex flex-col gap-12">
        <SectionHeading
          id="testimonials"
          kicker={d.testimonials.kicker}
          title={d.testimonials.title}
          guide={d.guide.testimonials}
        />
        <ul className="grid gap-4 md:grid-cols-3">
          {items.map((t, i) => (
            <li key={t.name} className="flex">
              <Reveal delay={i * 0.06} className="w-full">
                <figure className="flex h-full flex-col gap-6 rounded-[var(--radius-card)] border border-rule bg-surface p-6">
                  <div className="flex items-center justify-between">
                    <Quote className="size-6 text-accent rtl:-scale-x-100" aria-hidden />
                    {t.isPlaceholder && (
                      <span className="rounded-full border border-dashed border-accent px-2.5 py-0.5 font-mono text-[11px] text-accent">
                        {d.testimonials.placeholderBadge}
                      </span>
                    )}
                  </div>
                  <blockquote className="text-pretty leading-relaxed">{t.quote[lang]}</blockquote>
                  <figcaption className="mt-auto flex flex-col">
                    <span className="font-semibold">{t.name}</span>
                    <span className="text-sm text-muted">{t.role[lang]}</span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
