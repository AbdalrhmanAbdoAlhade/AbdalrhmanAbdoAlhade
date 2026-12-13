import { useCallback, useEffect, useRef, useState } from "react";
import { useApp } from "@/lib/app-context";
import { isVoiceSupported, speak, useSpeakingId } from "@/lib/voice";

const GREETED_KEY = "portfolio_greeted";
const INTRO_KEY = "portfolio_intro_seen";

const GREETING = {
  ar: "أهلًا! أنا مرشدك في الموقع. هتلاقيني معاك وإنت بتنزل.",
  en: "Hi! I'm your guide. I'll tag along as you scroll.",
};

const QUIPS = {
  ar: [
    "محتاج Backend بيتحمّل ضغط؟ كلّم عبدالرحمن.",
    "أنا مجرد صورة مرسومة، بس شغله حقيقي ١٠٠٪.",
    "نصيحة: انزل لآخر الصفحة، هناك زرار واتساب.",
    "لارافيل، جو، وفنجان قهوة. ده كل السر.",
  ],
  en: [
    "Need a backend that holds up under load? Talk to Abdalrhman.",
    "I'm just a drawing, but his work is 100% real.",
    "Pro tip: scroll to the bottom, the WhatsApp button lives there.",
    "Laravel, Go, and a cup of coffee. That's the whole secret.",
  ],
};

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

function BuddyFace({ speaking }: { speaking: boolean }) {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id="buddy-head" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0b1220" />
        </linearGradient>
      </defs>

      {/* antenna */}
      <line x1="50" y1="16" x2="50" y2="7" stroke="#34d399" strokeWidth="3" strokeLinecap="round" />
      <circle
        cx="50"
        cy="6"
        r="4"
        fill="#34d399"
        className={speaking ? "animate-pulse" : undefined}
      />

      {/* ears */}
      <rect x="6" y="42" width="8" height="20" rx="4" fill="#10b981" />
      <rect x="86" y="42" width="8" height="20" rx="4" fill="#10b981" />

      {/* head */}
      <rect
        x="12"
        y="16"
        width="76"
        height="66"
        rx="28"
        fill="url(#buddy-head)"
        stroke="#34d399"
        strokeWidth="3"
      />

      {/* face screen */}
      <rect x="23" y="27" width="54" height="44" rx="18" fill="#05080c" />

      {/* eyes (the group follows the cursor, the ellipses blink) */}
      <g data-buddy-look="">
        <ellipse cx="40" cy="47" rx="5.5" ry="7" fill="#34d399" className="buddy-blink" />
        <ellipse cx="60" cy="47" rx="5.5" ry="7" fill="#34d399" className="buddy-blink" />
      </g>

      {/* mouth */}
      {speaking ? (
        <rect x="43" y="60" width="14" height="4" rx="2" fill="#34d399" className="buddy-talk" />
      ) : (
        <path
          d="M42 59 Q50 65 58 59"
          fill="none"
          stroke="#34d399"
          strokeWidth="3"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

/**
 * A single floating guide character. It docks in the bottom corner and glides to
 * whichever [data-buddy-slot] element is in view, then speaks that note.
 */
export function BuddyGuide() {
  const { lang } = useApp();
  const langRef = useRef(lang);
  langRef.current = lang;

  const wrapRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const bubbleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wiggleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastQuip = useRef(-1);

  const speaking = useSpeakingId() !== null;
  const [bubble, setBubble] = useState<string | null>(null);
  const [wiggle, setWiggle] = useState(false);

  const say = useCallback((text: string, force: boolean) => {
    setBubble(text);
    if (bubbleTimer.current) clearTimeout(bubbleTimer.current);
    bubbleTimer.current = setTimeout(() => setBubble(null), Math.max(3200, text.length * 75));
    speak(text, langRef.current, { id: "guide", force });
  }, []);

  // Smooth follow loop: glide to the nearest in-view slot, otherwise dock in the corner
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = 0;
    let y = 0;
    let ready = false;
    let last = performance.now();
    let raf = 0;

    const avatarSize = () => (window.innerWidth < 640 ? 52 : 64);

    const computeTarget = () => {
      const s = avatarSize();
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      let bestRect: DOMRect | null = null;
      let bestDist = Infinity;
      document.querySelectorAll<HTMLElement>("[data-buddy-slot]").forEach((slot) => {
        const r = slot.getBoundingClientRect();
        const cy = r.top + r.height / 2;
        if (cy < vh * 0.15 || cy > vh * 0.85) return;
        const d = Math.abs(cy - vh / 2);
        if (d < bestDist) {
          bestDist = d;
          bestRect = r;
        }
      });

      if (bestRect) {
        const r = bestRect as DOMRect;
        return { x: r.left + (r.width - s) / 2, y: r.top + (r.height - s) / 2 };
      }

      const rtl = getComputedStyle(document.body).direction === "rtl";
      return { x: rtl ? vw - 16 - s : 16, y: vh - 84 - s };
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      const t = computeTarget();
      let vx = 0;
      if (!ready || reduceMotion) {
        x = t.x;
        y = t.y;
        if (!ready) {
          ready = true;
          el.style.opacity = "1";
        }
      } else {
        const k = 1 - Math.exp(-dt * 7);
        const nx = x + (t.x - x) * k;
        vx = (nx - x) / Math.max(dt, 0.001);
        x = nx;
        y += (t.y - y) * k;
      }

      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      if (tiltRef.current && !reduceMotion) {
        tiltRef.current.style.transform = `rotate(${clamp(vx / 70, -14, 14).toFixed(1)}deg)`;
      }

      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Eyes follow the pointer
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = wrapRef.current;
      const look = el?.querySelector<SVGGElement>("[data-buddy-look]");
      if (!el || !look) return;
      const r = el.getBoundingClientRect();
      const dx = clamp((e.clientX - (r.left + r.width / 2)) / 120, -1, 1) * 3;
      const dy = clamp((e.clientY - (r.top + r.height / 2)) / 120, -1, 1) * 2.5;
      look.setAttribute("transform", `translate(${dx.toFixed(2)} ${dy.toFixed(2)})`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // Greet once per session: right after the intro closes, or on first interaction if there is no intro
  useEffect(() => {
    const greet = () => {
      try {
        if (sessionStorage.getItem(GREETED_KEY) === "1") return;
        sessionStorage.setItem(GREETED_KEY, "1");
      } catch {
        // without storage the greeting may repeat on reload, which is harmless
      }
      say(GREETING[langRef.current], false);
    };

    let introSeen = false;
    try {
      introSeen = sessionStorage.getItem(INTRO_KEY) === "1";
    } catch {
      introSeen = true;
    }

    if (introSeen) {
      greet();
      return;
    }
    window.addEventListener("portfolio:intro-done", greet, { once: true });
    return () => window.removeEventListener("portfolio:intro-done", greet);
  }, [say]);

  useEffect(() => {
    return () => {
      if (bubbleTimer.current) clearTimeout(bubbleTimer.current);
      if (wiggleTimer.current) clearTimeout(wiggleTimer.current);
    };
  }, []);

  const onClick = () => {
    const list = QUIPS[langRef.current];
    let i = Math.floor(Math.random() * list.length);
    if (i === lastQuip.current) i = (i + 1) % list.length;
    lastQuip.current = i;

    setWiggle(true);
    if (wiggleTimer.current) clearTimeout(wiggleTimer.current);
    wiggleTimer.current = setTimeout(() => setWiggle(false), 700);
    say(list[i], true);
  };

  if (!isVoiceSupported()) return null;

  const isAr = lang === "ar";

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none fixed left-0 top-0 z-30 h-[52px] w-[52px] opacity-0 sm:h-16 sm:w-16"
      style={{ willChange: "transform" }}
    >
      {bubble && (
        <div
          role="status"
          className="buddy-pop pointer-events-none absolute bottom-full mb-2 w-max max-w-[220px] rounded-2xl border border-emerald-500/40 bg-card px-3 py-2 text-xs font-semibold leading-relaxed text-foreground shadow-lg start-0"
        >
          {bubble}
        </div>
      )}

      <div ref={tiltRef} className="h-full w-full">
        <button
          type="button"
          onClick={onClick}
          aria-label={isAr ? "المرشد: اضغط ليتكلم" : "Guide: click to hear a line"}
          className={`pointer-events-auto block h-full w-full cursor-pointer drop-shadow-[0_6px_14px_rgba(16,185,129,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${
            wiggle ? "buddy-wiggle" : "buddy-float"
          }`}
        >
          <BuddyFace speaking={speaking} />
        </button>
      </div>
    </div>
  );
}