import { Check, CreditCard, Gauge, Layers, ReceiptText, Server, type LucideIcon } from "lucide-react";
import { useApp } from "@/src/lib/app-context";
import { track } from "@/src/lib/analytics";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { Reveal } from "@/src/components/ui/Reveal";

const ICONS: Record<string, LucideIcon> = {
  backend: Server,
  saas: Layers,
  zatca: ReceiptText,
  payments: CreditCard,
  devops: Gauge,
};

export function Services() {
  const { d } = useApp();

  return (
    <section id="services" aria-labelledby="services-title" className="section-pad border-t border-rule">
      <div className="wrap flex flex-col gap-12">
        <SectionHeading
          id="services"
          kicker={d.services.kicker}
          title={d.services.title}
          sub={d.services.sub}
          guide={d.guide.services}
        />

        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {d.services.items.map((s, i) => {
            const Icon = ICONS[s.id] ?? Server;
            return (
              <li key={s.id} className="flex">
                <Reveal
                  delay={i * 0.05}
                  className="flex w-full flex-col gap-5 rounded-[var(--radius-card)] border border-rule bg-surface p-6 transition-colors hover:border-accent"
                >
                  <span className="inline-flex size-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-balance text-lg font-bold">{s.title}</h3>
                    <p className="text-pretty text-sm leading-relaxed text-muted">{s.desc}</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <p className="font-mono text-xs text-muted">{d.services.whatYouGet}</p>
                    <ul className="flex flex-col gap-2">
                      {s.bullets.map((b) => (
                        <li key={b} className="flex gap-2 text-sm leading-relaxed">
                          <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href="#contact"
                    onClick={() => track("cta_click", { location: `service_${s.id}` })}
                    className="mt-auto inline-flex w-fit items-center gap-1 pt-2 text-sm font-semibold text-accent underline-offset-4 hover:underline"
                  >
                    {d.services.cta}
                    <span aria-hidden className="rtl:-scale-x-100">
                      →
                    </span>
                  </a>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
