import { useRef, useState, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useApp } from "@/src/lib/app-context";
import { track } from "@/src/lib/analytics";
import { CASE_STUDIES, type CaseStudyMeta } from "@/src/data/site";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { CaseStudyImage } from "@/src/components/site/CaseStudyImage";
import { CaseStudyDialog } from "@/src/components/site/CaseStudyDialog";

export function Work() {
  const { d, dir } = useApp();
  const scroller = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState<CaseStudyMeta | null>(null);

  function scrollByCard(direction: 1 | -1) {
    const el = scroller.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = (card?.getBoundingClientRect().width ?? 360) + 20;
    el.scrollBy({ left: direction * step * (dir === "rtl" ? -1 : 1), behavior: "smooth" });
  }

  function open(study: CaseStudyMeta) {
    setActive(study);
    track("project_open", { project: study.id });
  }

  const PrevIcon = dir === "rtl" ? ArrowRight : ArrowLeft;
  const NextIcon = dir === "rtl" ? ArrowLeft : ArrowRight;
  const navBtn =
    "inline-flex size-11 items-center justify-center rounded-full border border-rule bg-surface text-ink transition-colors hover:border-accent";

  return (
    <section id="work" aria-labelledby="work-title" className="section-pad border-t border-rule">
      <div className="wrap flex flex-col gap-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="work"
            kicker={d.work.kicker}
            title={d.work.title}
            sub={d.work.sub}
            guide={d.guide.work}
          />
          <div className="flex gap-2">
            <button type="button" onClick={() => scrollByCard(-1)} aria-label={d.a11y.prev} className={navBtn}>
              <PrevIcon className="size-5" aria-hidden />
            </button>
            <button type="button" onClick={() => scrollByCard(1)} aria-label={d.a11y.next} className={navBtn}>
              <NextIcon className="size-5" aria-hidden />
            </button>
          </div>
        </div>
      </div>

      <ul
        ref={scroller}
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-6 [padding-inline:max(1.125rem,calc((100vw-76rem)/2+2.5rem))] [scroll-padding-inline:max(1.125rem,calc((100vw-76rem)/2+2.5rem))]"
      >
        {CASE_STUDIES.map((study) => (
          <li key={study.id} className="w-[85vw] max-w-[24rem] shrink-0 snap-start sm:w-[24rem]">
            <TiltCard study={study} onOpen={() => open(study)} />
          </li>
        ))}
      </ul>

      <CaseStudyDialog study={active} onClose={() => setActive(null)} />
    </section>
  );
}

function TiltCard({ study, onOpen }: { study: CaseStudyMeta; onOpen: () => void }) {
  const { d } = useApp();
  const c = d.work.items[study.id];
  const ref = useRef<HTMLButtonElement>(null);

  function onMove(e: PointerEvent<HTMLButtonElement>) {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg)`;
  }

  return (
    <button
      ref={ref}
      type="button"
      onClick={onOpen}
      onPointerMove={onMove}
      onPointerLeave={() => ref.current && (ref.current.style.transform = "")}
      aria-haspopup="dialog"
      className="group flex h-full w-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-rule bg-surface text-start transition-[transform,border-color] duration-300 ease-[var(--ease-out-expo)] hover:border-accent"
    >
      <CaseStudyImage study={study} alt="" className="aspect-[16/10] w-full border-b border-rule" />
      <div className="flex flex-1 flex-col gap-3 p-6">
        <p className="font-mono text-xs text-accent">{c.category}</p>
        <h3 className="text-balance text-xl font-bold">{c.title}</h3>
        <p className="text-pretty text-sm leading-relaxed text-muted">{c.summary}</p>
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-3" aria-label={d.work.labels.stack}>
          {study.stack.slice(0, 4).map((s) => (
            <li key={s} dir="ltr" className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] text-ink">
              {s}
            </li>
          ))}
        </ul>
        <span className="inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-ink">
          {d.work.open}
          <ArrowUpRight
            className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
            aria-hidden
          />
        </span>
      </div>
    </button>
  );
}
