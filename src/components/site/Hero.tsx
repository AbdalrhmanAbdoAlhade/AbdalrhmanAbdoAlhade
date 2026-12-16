import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useApp } from "@/src/lib/app-context";
import { track } from "@/src/lib/analytics";
import { MagneticLink } from "@/src/components/ui/MagneticLink";

export function Hero() {
  const { d } = useApp();
  const reduce = useReducedMotion();

  const item = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay: 0.08 * i, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0 -z-10" />

      <div className="wrap flex flex-col gap-10 pb-16 pt-14 sm:pt-20 lg:pb-24 lg:pt-28">
        <motion.p
          {...item(0)}
          className="inline-flex w-fit items-center gap-2.5 rounded-full border border-rule bg-surface px-4 py-1.5 text-sm text-ink"
        >
          <span aria-hidden className="live-dot size-2 rounded-full bg-[#22c55e]" />
          {d.hero.badge}
        </motion.p>

        <div className="flex max-w-4xl flex-col gap-6">
          <motion.p {...item(1)} className="font-mono text-sm text-muted">
            {d.hero.eyebrow}
          </motion.p>
          <motion.h1
            {...item(2)}
            id="hero-title"
            className="text-balance text-4xl font-bold leading-[1.15] sm:text-5xl lg:text-7xl lg:leading-[1.08]"
          >
            {d.hero.title}
          </motion.h1>
          <motion.p {...item(3)} className="max-w-2xl text-pretty text-lg leading-relaxed text-muted">
            {d.hero.sub}
          </motion.p>
        </div>

        <motion.div {...item(4)} className="flex flex-col gap-3 sm:flex-row">
          <MagneticLink href="#contact" onClick={() => track("cta_click", { location: "hero_primary" })}>
            {d.hero.ctaPrimary}
            <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden />
          </MagneticLink>
          <MagneticLink
            href="#work"
            variant="secondary"
            onClick={() => track("cta_click", { location: "hero_secondary" })}
          >
            {d.hero.ctaSecondary}
            <ArrowDown className="size-4" aria-hidden />
          </MagneticLink>
        </motion.div>

        <motion.dl
          {...item(5)}
          className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-rule bg-rule sm:grid-cols-3"
        >
          {d.hero.trust.map((t) => (
            <div key={t.label} className="flex flex-col gap-1 bg-canvas px-5 py-4">
              <dt className="sr-only">{t.label}</dt>
              <dd className="font-mono text-2xl font-semibold text-ink">{t.value}</dd>
              <dd className="text-sm text-muted">{t.label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
