import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "motion/react";
import { useApp } from "@/lib/app-context";
import { PROFILE } from "@/data/profile";

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setValue(to);
      return;
    }
    const controls = animate(0, to, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  const prefix = suffix === "%" ? "" : "+";
  const tail = suffix === "%" ? "%" : suffix === "M+" ? "M" : "";

  return (
    <span ref={ref} dir="ltr" className="tabular-nums">
      {prefix}
      {value}
      {tail}
    </span>
  );
}

export function BigStats() {
  const { lang } = useApp();
  const isAr = lang === "ar";

  return (
    <section aria-label={isAr ? "أرقام" : "Numbers"} className="border-b border-border py-10 sm:py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-8 px-4 sm:px-6 lg:grid-cols-4">
        {PROFILE.stats.map((s) => (
          <div key={s.labelEn} className="min-w-0">
            <div className="font-mono text-4xl font-black leading-none text-foreground sm:text-6xl lg:text-7xl">
              <CountUp to={s.num} suffix={s.suffix} />
            </div>
            <div className="mt-2 text-xs font-semibold text-muted-foreground sm:mt-3 sm:text-sm">
              {isAr ? s.labelAr : s.labelEn}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}