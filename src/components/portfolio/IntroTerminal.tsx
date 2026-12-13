import { useCallback, useEffect, useRef, useState } from "react";
import { useApp } from "@/lib/app-context";

const SEEN_KEY = "portfolio_intro_seen";
const COMMAND = "php artisan portfolio:serve";

type Row = { key: string; value: string; ok?: boolean };

const ROWS: Row[] = [
  { key: "backend", value: "Laravel · Go · REST & real-time APIs", ok: true },
  { key: "shipped", value: "Rouqy · Zala3ba · ZATCA e-invoicing SaaS", ok: true },
  { key: "stack", value: "multi-tenancy · RBAC · payment gateways", ok: true },
  { key: "status", value: "available for new projects", ok: true },
  { key: "buddy", value: "your guide", ok: false },
];

function hasSeenIntro(): boolean {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

function markIntroSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    // storage may be blocked; the intro simply shows again next visit
  }
}

export function IntroTerminal() {
  const { lang } = useApp();
  const isAr = lang === "ar";

  const [open, setOpen] = useState<boolean>(() => !hasSeenIntro());
  const [leaving, setLeaving] = useState(false);
  const [typed, setTyped] = useState("");
  const [visibleRows, setVisibleRows] = useState(0);
  const [ready, setReady] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const close = useCallback(() => {
    if (leaving) return;
    markIntroSeen();
    setLeaving(true);
    closeTimer.current = setTimeout(() => {
      setOpen(false);
      // The guide greets the visitor once the intro is gone (this click/keypress also unlocks audio)
      window.dispatchEvent(new Event("portfolio:intro-done"));
    }, 450);
  }, [leaving]);

  // Lock page scroll while the intro is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Type the command, then reveal rows one by one
  useEffect(() => {
    if (!open) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      setTyped(COMMAND);
      setVisibleRows(ROWS.length);
      setReady(true);
      return;
    }

    const timers: ReturnType<typeof setTimeout>[] = [];
    let i = 0;

    const typeNext = () => {
      i += 1;
      setTyped(COMMAND.slice(0, i));
      if (i < COMMAND.length) {
        timers.push(setTimeout(typeNext, 38));
      } else {
        ROWS.forEach((_, idx) => {
          timers.push(setTimeout(() => setVisibleRows(idx + 1), 350 + idx * 320));
        });
        timers.push(setTimeout(() => setReady(true), 350 + ROWS.length * 320 + 200));
      }
    };

    timers.push(setTimeout(typeNext, 500));
    return () => timers.forEach(clearTimeout);
  }, [open]);

  // Enter / Escape dismiss the intro
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === "Escape") {
        e.preventDefault();
        close();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  useEffect(() => {
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? "مقدمة تفاعلية" : "Interactive intro"}
      dir="ltr"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#05080c] px-4 transition-opacity duration-500 ${
        leaving ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-30" />

      <button
        type="button"
        onClick={close}
        className="absolute end-4 top-4 rounded-full border border-slate-700 px-4 py-2 font-mono text-xs font-semibold text-slate-300 transition-colors hover:border-emerald-500/60 hover:text-emerald-300 sm:end-8 sm:top-8"
      >
        {isAr ? "تخطّي المقدمة" : "Skip intro"}
      </button>

      <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-800 bg-[#090D13] font-mono shadow-2xl">
        <div className="flex items-center gap-1.5 border-b border-slate-800/80 bg-[#0E141D] px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
          <span className="ms-2 text-[11px] text-slate-400">abdalrhman@portfolio ~ zsh</span>
        </div>

        <div className="min-h-[300px] space-y-2 p-4 text-[12px] leading-relaxed text-slate-200 sm:p-6 sm:text-[13.5px]">
          <div className="text-slate-500"># best with a cup of coffee</div>

          <div className="flex items-start gap-2">
            <span className="font-bold text-emerald-400">~ $</span>
            <span className="break-all">
              {typed}
              {!ready && (
                <span className="ms-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-emerald-400 align-middle" />
              )}
            </span>
          </div>

          {ROWS.slice(0, visibleRows).map((row) => (
            <div key={row.key} className="flex gap-3">
              <span className="w-4 shrink-0 text-emerald-400">{row.ok ? "✔" : "+"}</span>
              <span className="w-16 shrink-0 text-slate-400 sm:w-20">{row.key}</span>
              <span className="min-w-0 text-slate-100">{row.value}</span>
            </div>
          ))}

          {ready && (
            <div className="pt-3">
              <button
                type="button"
                onClick={close}
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 transition-colors hover:bg-emerald-400 sm:text-sm"
              >
                <span>{isAr ? "شغّل الموقع" : "Run it"}</span>
                <kbd className="rounded bg-slate-950/20 px-1.5 py-0.5 text-[10px]">return ⏎</kbd>
              </button>
              <p className="mt-3 text-[11px] text-slate-500">
                {isAr ? "🔊 الصوت شغال افتراضيًا، وتقدر تكتمه بعد كده" : "🔊 Sound is on by default; you can mute it anytime"}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}