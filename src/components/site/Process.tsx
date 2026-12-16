import { useApp } from "@/src/lib/app-context";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { Reveal } from "@/src/components/ui/Reveal";

export function Process() {
  const { d } = useApp();

  return (
    <section id="process" aria-labelledby="process-title" className="section-pad border-t border-rule">
      <div className="wrap flex flex-col gap-12">
        <SectionHeading id="process" kicker={d.process.kicker} title={d.process.title} guide={d.guide.process} />

        <ol className="relative grid gap-8 md:grid-cols-4 md:gap-6">
          <span
            aria-hidden
            className="absolute inset-y-0 start-5 w-px bg-rule md:inset-x-0 md:start-0 md:top-5 md:h-px md:w-auto"
          />
          {d.process.steps.map((step, i) => (
            <li key={step.title} className="relative flex gap-5 md:flex-col">
              <Reveal delay={i * 0.08} className="flex gap-5 md:flex-col">
                <span className="relative z-10 inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-accent bg-canvas font-mono text-sm font-semibold text-accent">
                  {i + 1}
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-bold">{step.title}</h3>
                  <p className="text-pretty text-sm leading-relaxed text-muted">{step.desc}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
