import { useEffect, useRef, useState } from "react";
import { useReducedMotion, useInView } from "motion/react";
import { RotateCcw, SkipForward } from "lucide-react";
import { useApp } from "@/src/lib/app-context";
import { GuideComment } from "@/src/components/ui/SectionHeading";

const TYPE_MS = 45;
const LINE_PAUSE_MS = 420;

export function TerminalIntro() {
  const { d, lang } = useApp();
  const lines = d.terminal.lines;
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });

  const [lineIdx, setLineIdx] = useState(0);
  const [chars, setChars] = useState(0);
  const [run, setRun] = useState(0);
  const done = lineIdx >= lines.length;

  useEffect(() => {
    setLineIdx(reduce ? lines.length : 0);
    setChars(0);
  }, [lang, reduce, lines.length, run]);

  useEffect(() => {
    if (!inView || done || reduce) return;
    const cmd = lines[lineIdx].cmd;
    const timer =
      chars < cmd.length
        ? setTimeout(() => setChars((c) => c + 1), TYPE_MS)
        : setTimeout(() => {
            setLineIdx((i) => i + 1);
            setChars(0);
          }, LINE_PAUSE_MS);
    return () => clearTimeout(timer);
  }, [inView, done, reduce, lineIdx, chars, lines]);

  return (
    <section aria-label={d.terminal.label} className="pb-8">
      <div className="wrap flex flex-col gap-4">
        <GuideComment section="terminal" text={d.guide.terminal} />
        <div
          ref={ref}
          dir="ltr"
          className="overflow-hidden rounded-[var(--radius-card)] border border-rule bg-terminal text-terminal-ink shadow-2xl shadow-black/20"
        >
          <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
            <div className="flex items-center gap-2" aria-hidden>
              <span className="size-3 rounded-full bg-[#ff5f57]" />
              <span className="size-3 rounded-full bg-[#febc2e]" />
              <span className="size-3 rounded-full bg-[#28c840]" />
              <span className="ms-3 font-mono text-xs text-white/50">~/abdalrhman — zsh</span>
            </div>
            <button
              type="button"
              onClick={() => (done ? setRun((r) => r + 1) : setLineIdx(lines.length))}
              className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-white/15 px-3 font-mono text-xs text-white/80 transition-colors hover:border-terminal-accent hover:text-terminal-accent"
            >
              {done ? <RotateCcw className="size-3.5" aria-hidden /> : <SkipForward className="size-3.5" aria-hidden />}
              {done ? d.terminal.replay : d.terminal.skip}
            </button>
          </div>

          <div
            className="min-h-64 px-5 py-5 font-mono text-sm leading-relaxed sm:px-6 sm:text-[15px]"
            aria-live="off"
          >
            {/* full text for assistive tech; the animated copy is decorative */}
            <ul className="sr-only">
              {lines.map((l) => (
                <li key={l.cmd}>
                  {l.cmd}: {l.out}
                </li>
              ))}
            </ul>
            <div aria-hidden className="flex flex-col gap-3">
              {lines.slice(0, Math.min(lineIdx + 1, lines.length)).map((l, i) => {
                const typing = i === lineIdx && !done;
                return (
                  <div key={`${run}-${l.cmd}`} className="flex flex-col gap-1">
                    <p>
                      <span className="text-terminal-accent">❯</span> {typing ? l.cmd.slice(0, chars) : l.cmd}
                      {typing && <span className="caret ms-0.5 inline-block h-4 w-2 translate-y-0.5 bg-terminal-ink" />}
                    </p>
                    {!typing && (
                      <p dir={lang === "ar" ? "auto" : "ltr"} className="text-white/65">
                        {l.out}
                      </p>
                    )}
                  </div>
                );
              })}
              {done && (
                <p>
                  <span className="text-terminal-accent">❯</span>
                  <span className="caret ms-2 inline-block h-4 w-2 translate-y-0.5 bg-terminal-ink" />
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
