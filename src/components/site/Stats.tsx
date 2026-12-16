import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { useApp } from "@/src/lib/app-context";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { Reveal } from "@/src/components/ui/Reveal";
import { cn } from "@/src/lib/utils";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} dir="ltr" className="inline-block tabular-nums">
      {display}
      <span className="text-accent">{suffix}</span>
    </span>
  );
}

export function Stats() {
  const { d } = useApp();

  return (
    <section aria-labelledby="stats-title" className="section-pad">
      <div className="wrap flex flex-col gap-12">
        <SectionHeading id="stats" kicker={d.stats.kicker} title={d.stats.title} guide={d.guide.stats} />

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          {d.stats.items.map((s, i) => (
            <li
              key={s.label}
              className={cn(
                "flex",
                i === 0 && "lg:col-span-2 lg:row-span-2",
                i === 3 && "sm:col-span-2 lg:col-span-2",
              )}
            >
              <Reveal
                delay={i * 0.06}
                className={cn(
                  "flex w-full flex-col justify-end gap-3 rounded-[var(--radius-card)] border border-rule bg-surface p-6",
                  i === 0 ? "min-h-52 lg:min-h-full lg:p-8" : "min-h-40",
                )}
              >
                <p
                  className={cn(
                    "font-mono font-semibold leading-none text-ink",
                    i === 0 ? "text-6xl lg:text-8xl" : "text-5xl",
                  )}
                >
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="text-pretty text-sm leading-relaxed text-muted sm:text-base">{s.label}</p>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="font-mono text-xs text-muted">{d.stats.note}</p>
      </div>
    </section>
  );
}
