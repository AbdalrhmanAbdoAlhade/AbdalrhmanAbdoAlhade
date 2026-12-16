import { useEffect, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { useApp } from "@/src/lib/app-context";
import { track } from "@/src/lib/analytics";
import type { CaseStudyMeta } from "@/src/data/site";
import { CaseStudyImage } from "@/src/components/site/CaseStudyImage";

interface Props {
  study: CaseStudyMeta | null;
  onClose: () => void;
}

export function CaseStudyDialog({ study, onClose }: Props) {
  const { d } = useApp();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (study && !dialog.open) dialog.showModal();
    if (!study && dialog.open) dialog.close();
  }, [study]);

  const c = study ? d.work.items[study.id] : null;
  const L = d.work.labels;

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="case-title"
      className="m-auto max-h-[92dvh] w-[min(52rem,calc(100vw-1.5rem))] overflow-y-auto rounded-[var(--radius-card)] border border-rule bg-surface p-0 text-ink"
    >
      {study && c && (
        <article className="flex flex-col">
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-rule bg-surface/95 px-6 py-4 backdrop-blur">
            <p className="font-mono text-xs text-accent">{c.category}</p>
            <button
              type="button"
              onClick={onClose}
              aria-label={d.a11y.close}
              className="inline-flex size-10 items-center justify-center rounded-full hover:bg-accent-soft"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>

          <CaseStudyImage study={study} alt={c.title} className="aspect-[16/9] border-b border-rule" />

          <div className="flex flex-col gap-8 p-6 sm:p-8">
            <header className="flex flex-col gap-3">
              <h2 id="case-title" className="text-balance text-2xl font-bold sm:text-3xl">
                {c.title}
              </h2>
              <p className="text-pretty leading-relaxed text-muted">{c.summary}</p>
            </header>

            <div className="grid gap-8 sm:grid-cols-2">
              <Block label={L.problem}>{c.problem}</Block>
              <Block label={L.solution}>{c.solution}</Block>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">{L.architecture}</h3>
              <ul className="flex flex-col gap-2">
                {c.architecture.map((a) => (
                  <li key={a} className="flex gap-3 leading-relaxed">
                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">{L.stack}</h3>
              <ul className="flex flex-wrap gap-2">
                {study.stack.map((s) => (
                  <li key={s} dir="ltr" className="rounded-full border border-rule px-3 py-1 font-mono text-xs">
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-8 sm:grid-cols-2">
              <Block label={L.role}>{c.role}</Block>
              <Block label={L.outcome}>
                {c.outcome}
                {/* TODO metrics are kept visible in dev only so they never ship as placeholder copy */}
                {import.meta.env.DEV && (
                  <span className="mt-2 block font-mono text-xs text-accent">{c.metric}</span>
                )}
              </Block>
            </div>

            {study.liveUrl && (
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("project_visit", { project: study.id })}
                className="inline-flex min-h-12 w-fit items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-ink"
              >
                {d.work.visit}
                <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden />
                <span className="sr-only">({d.a11y.externalLink})</span>
              </a>
            )}
          </div>
        </article>
      )}
    </dialog>
  );
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">{label}</h3>
      <p className="text-pretty leading-relaxed">{children}</p>
    </div>
  );
}
