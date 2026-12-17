import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { Square, Volume2 } from "lucide-react";
import { useApp } from "@/src/lib/app-context";
import {
  clearVoiceNotice,
  isIntroBlocking,
  isVoiceSupported,
  setVoiceEnabled,
  speak,
  stopSpeaking,
  toggleSpeak,
  useSpeakingId,
  useSpeakingProgress,
  useVoiceEnabled,
  useVoiceNotice,
} from "@/src/lib/voice";

export const BUDDY_GREETING = {
  ar: "أهلاً بك في معرض أعمال عبدالرحمن عبده. كل منصة هنا مُهندَسة بـ Laravel و Go و React — مرّر للأسفل وسأرافقك في جولة سريعة عبر الأقسام.",
  en: "Welcome to Abdalrhman Abdo's portfolio. Everything here is engineered with Laravel, Go, and React — scroll down for the tour.",
};

const QUIPS = {
  ar: [
    "أُطلق أكثر من 75 منصة وموقعاً في بيئة الإنتاج الفعلية باستخدام Laravel و Go.",
    "كل منصة SaaS هنا مبنية بعزل تام للمستأجرين وصلاحيات وصول دقيقة.",
    "يمكنك تصفح القرص التفاعلي أو النقر على أي منصة لاستعراض تفاصيلها المعمارية.",
    "محرك القيود المزدوجة يضمن توازن كل معاملة مالية بدقة متناهية ودون أي فوارق.",
    "هل تخطط لبناء منصة جديدة؟ يمكنك التواصل معي مباشرة عبر واتساب في أسفل الصفحة.",
  ],
  en: [
    "Over 75 live platforms & sites shipped across Laravel, Go, and React.",
    "Every SaaS platform here enforces strict tenant isolation and RBAC.",
    "Scroll the rotary dial to inspect live platforms one by one.",
    "Go double-entry ledger workers balance every debit and credit atomically.",
    "Ready to build your next platform? Direct WhatsApp is right below.",
  ],
};

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

export function VoiceEqualizer({ active }: { active: boolean }) {
  return (
    <span className="inline-flex h-3.5 items-end gap-[2px]" aria-hidden="true">
      <span
        className={`w-[2px] rounded-full bg-current transition-all ${
          active ? "voice-bar-1 h-full" : "h-1.5"
        }`}
      />
      <span
        className={`w-[2px] rounded-full bg-current transition-all ${
          active ? "voice-bar-2 h-full" : "h-3"
        }`}
      />
      <span
        className={`w-[2px] rounded-full bg-current transition-all ${
          active ? "voice-bar-3 h-full" : "h-2"
        }`}
      />
    </span>
  );
}

function ChromeBuddyFace({
  speaking,
  lookRef,
}: {
  speaking: boolean;
  lookRef: React.RefObject<SVGGElement | null>;
}) {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full overflow-visible" aria-hidden="true">
      <defs>
        <radialGradient id="chrome-shell" cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="28%" stopColor="#e5e7eb" />
          <stop offset="58%" stopColor="#9ca3af" />
          <stop offset="84%" stopColor="#f3f4f6" />
          <stop offset="100%" stopColor="#6b7280" />
        </radialGradient>
        <linearGradient id="visor-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#14171c" />
          <stop offset="100%" stopColor="#07090c" />
        </linearGradient>
        <radialGradient id="emerald-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#6ee7b7" />
          <stop offset="100%" stopColor="#10b981" />
        </radialGradient>
      </defs>

      {/* Soft ground reflection */}
      <ellipse cx="60" cy="108" rx="30" ry="6" fill="rgba(0,0,0,0.14)" />

      {/* Emerald telemetry antenna */}
      <line x1="60" y1="22" x2="60" y2="10" stroke="#9ca3af" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="60" cy="9" r="5" fill="url(#emerald-glow)" />

      {/* Chrome side pods */}
      <rect x="8" y="48" width="11" height="24" rx="5.5" fill="url(#chrome-shell)" />
      <rect x="101" y="48" width="11" height="24" rx="5.5" fill="url(#chrome-shell)" />

      {/* Main liquid chrome sphere head */}
      <rect
        x="16"
        y="22"
        width="88"
        height="76"
        rx="34"
        fill="url(#chrome-shell)"
        stroke="rgba(255,255,255,0.75)"
        strokeWidth="1.5"
      />

      {/* Specular highlight crescent */}
      <path
        d="M32 34 C44 26, 72 26, 86 34"
        fill="none"
        stroke="rgba(255,255,255,0.85)"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Dark glass visor */}
      <rect x="27" y="36" width="66" height="48" rx="22" fill="url(#visor-dark)" />

      {/* Cursor-tracking emerald eyes */}
      <g ref={lookRef}>
        <ellipse cx="47" cy="56" rx="5.5" ry="8" fill="url(#emerald-glow)" className="buddy-blink" />
        <ellipse cx="73" cy="56" rx="5.5" ry="8" fill="url(#emerald-glow)" className="buddy-blink" />
        <circle cx="49" cy="53" r="1.8" fill="#ffffff" opacity="0.85" />
        <circle cx="75" cy="53" r="1.8" fill="#ffffff" opacity="0.85" />
      </g>

      {/* Expressive mouth */}
      {speaking ? (
        <rect x="52" y="70" width="16" height="4.5" rx="2.25" fill="#34d399" className="buddy-talk" />
      ) : (
        <path
          d="M51 69 Q60 76 69 69"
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
 * Floating Chrome Buddy that smoothly docks into the active [data-buddy-seat]
 * waypoint in the viewport, tilts with horizontal velocity, and looks toward the pointer.
 */
export function BuddyGuide() {
  const { lang } = useApp();
  const langRef = useRef(lang);
  langRef.current = lang;
  const wrapRef = useRef<HTMLDivElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const lookRef = useRef<SVGGElement>(null);
  const bubbleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wiggleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastQuip = useRef(-1);
  const speakingId = useSpeakingId();
  const speaking = speakingId !== null;
  const voiceEnabled = useVoiceEnabled();
  const voiceNotice = useVoiceNotice();
  const [bubble, setBubble] = useState<string | null>(null);
  const [bubbleShift, setBubbleShift] = useState(0);
  const [wiggle, setWiggle] = useState(false);

  const showBubble = useCallback((text: string, durationMs?: number) => {
    setBubble(text);
    if (bubbleTimer.current) clearTimeout(bubbleTimer.current);
    bubbleTimer.current = setTimeout(
      () => setBubble(null),
      durationMs ?? Math.max(4200, text.length * 78),
    );
  }, []);

  useLayoutEffect(() => {
    if (!bubble || !wrapRef.current || !bubbleRef.current) {
      setBubbleShift(0);
      return;
    }
    const wr = wrapRef.current.getBoundingClientRect();
    const br = bubbleRef.current.getBoundingClientRect();
    const halfW = br.width / 2;
    const centerX = wr.left + wr.width / 2;
    const margin = 12;
    const minCenter = margin + halfW;
    const maxCenter = window.innerWidth - margin - halfW;
    const clampedCenter =
      minCenter <= maxCenter ? clamp(centerX, minCenter, maxCenter) : window.innerWidth / 2;
    setBubbleShift(Math.round(clampedCenter - centerX));
  }, [bubble]);

  const say = useCallback(
    (text: string, force: boolean) => {
      showBubble(text);
      speak(text, langRef.current, { id: "guide", force });
    },
    [showBubble],
  );

  // Surface voice availability notices clearly in the Buddy bubble when browser lacks a voice
  useEffect(() => {
    if (voiceNotice) {
      showBubble(voiceNotice, 7200);
    }
  }, [voiceNotice, showBubble]);

  // Stop stale speech cleanly when switching language
  const prevLangRef = useRef(lang);
  useEffect(() => {
    if (prevLangRef.current !== lang) {
      prevLangRef.current = lang;
      stopSpeaking();
      clearVoiceNotice();
      setBubble(null);
    }
  }, [lang]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = 0;
    let y = 0;
    let ready = false;
    let last = performance.now();
    let raf = 0;

    const computeTarget = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const baseSize = vw < 640 ? 52 : 62;
      let bestRect: DOMRect | null = null;
      let bestDist = Infinity;

      document.querySelectorAll<HTMLElement>("[data-buddy-seat]").forEach((slot) => {
        const r = slot.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) return;
        const cy = r.top + r.height / 2;
        if (cy < vh * 0.1 || cy > vh * 0.9) return;
        const d = Math.abs(cy - vh / 2);
        if (d < bestDist) {
          bestDist = d;
          bestRect = r;
        }
      });

      if (bestRect) {
        const r = bestRect as DOMRect;
        return { x: r.left + (r.width - baseSize) / 2, y: r.top + (r.height - baseSize) / 2 };
      }
      const rtl = getComputedStyle(document.body).direction === "rtl";
      return { x: rtl ? vw - 18 - baseSize : 18, y: vh - 24 - baseSize };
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
        const k = 1 - Math.exp(-dt * 8);
        const nx = x + (t.x - x) * k;
        vx = (nx - x) / Math.max(dt, 0.001);
        x = nx;
        y += (t.y - y) * k;
      }

      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      if (tiltRef.current && !reduceMotion) {
        tiltRef.current.style.transform = `rotate(${clamp(vx / 75, -14, 14).toFixed(1)}deg)`;
      }
      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (
      window.matchMedia("(hover: none)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const onMove = (e: PointerEvent) => {
      const el = wrapRef.current;
      const look = lookRef.current;
      if (!el || !look) return;
      const r = el.getBoundingClientRect();
      const dx = clamp((e.clientX - (r.left + r.width / 2)) / 140, -1, 1) * 3.5;
      const dy = clamp((e.clientY - (r.top + r.height / 2)) / 140, -1, 1) * 2.8;
      look.setAttribute("transform", `translate(${dx.toFixed(2)} ${dy.toFixed(2)})`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => {
    return () => {
      if (bubbleTimer.current) clearTimeout(bubbleTimer.current);
      if (wiggleTimer.current) clearTimeout(wiggleTimer.current);
    };
  }, []);

  const onClick = () => {
    setWiggle(true);
    if (wiggleTimer.current) clearTimeout(wiggleTimer.current);
    wiggleTimer.current = setTimeout(() => setWiggle(false), 680);

    if (!voiceEnabled) {
      setVoiceEnabled(true);
      const greeting = BUDDY_GREETING[langRef.current];
      if (window.scrollY <= 180) {
        speak(greeting, langRef.current, { id: "guide", force: true });
      } else {
        say(greeting, true);
      }
      return;
    }
    if (speakingId === "guide") {
      stopSpeaking();
      setBubble(null);
      return;
    }
    const list = QUIPS[langRef.current];
    let i = Math.floor(Math.random() * list.length);
    if (i === lastQuip.current) i = (i + 1) % list.length;
    lastQuip.current = i;
    say(list[i], true);
  };

  const isAr = lang === "ar";

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none fixed left-0 top-0 z-40 h-[52px] w-[52px] opacity-0 transition-opacity duration-300 sm:h-[62px] sm:w-[62px]"
      style={{ willChange: "transform" }}
    >
      {bubble && (
        <div
          ref={bubbleRef}
          role="status"
          style={{ transform: `translateX(calc(-50% + ${bubbleShift}px))` }}
          className="pointer-events-none absolute bottom-full left-1/2 mb-3 w-max max-w-[min(250px,calc(100vw-1.5rem))] rounded-2xl border border-[var(--rule)] bg-[var(--surface)]/95 px-3.5 py-2.5 text-xs font-medium leading-relaxed text-[var(--ink)] shadow-xl backdrop-blur-md"
        >
          <div className="flex items-center gap-2">
            {speaking && voiceEnabled && (
              <span className="shrink-0 text-[var(--accent)]">
                <VoiceEqualizer active />
              </span>
            )}
            <span>{bubble}</span>
          </div>
        </div>
      )}
      <div ref={tiltRef} className="h-full w-full">
        <button
          type="button"
          onClick={onClick}
          aria-label={isAr ? "المرشد التفاعلي: اضغط للتحدث" : "Interactive guide: click to hear a note"}
          className={`pointer-events-auto block h-full w-full cursor-pointer rounded-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.16)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
            wiggle ? "buddy-wiggle" : "buddy-float"
          }`}
        >
          <ChromeBuddyFace speaking={speaking} lookRef={lookRef} />
        </button>
      </div>
    </div>
  );
}

interface BuddySeatProps {
  ar: string;
  en: string;
  variant?: "inline" | "center" | "chat";
  autoSpeak?: boolean;
  className?: string;
}

/**
 * Waypoint seat where the floating Chrome Buddy docks, syncs live caption words
 * with actual speech progress, and lets visitors play/stop voice narration anytime.
 */
export function BuddySeat({
  ar,
  en,
  variant = "center",
  autoSpeak = true,
  className = "",
}: BuddySeatProps) {
  const { lang } = useApp();
  const isAr = lang === "ar";
  const text = isAr ? ar : en;
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.45 });
  const enabled = useVoiceEnabled();
  const speakingId = useSpeakingId();
  const speakingProgress = useSpeakingProgress();
  const spokenLangRef = useRef<string | null>(null);
  const revealedTextRef = useRef<string>("");
  const [revealedWords, setRevealedWords] = useState(0);
  const words = text.trim().split(/\s+/);

  // Allow speaking again cleanly whenever language changes
  useEffect(() => {
    if (spokenLangRef.current && spokenLangRef.current !== lang) {
      spokenLangRef.current = null;
      revealedTextRef.current = "";
      setRevealedWords(0);
    }
  }, [lang]);

  // Reset spoken state when sound is explicitly re-enabled while seat is visible
  useEffect(() => {
    if (!enabled) {
      spokenLangRef.current = null;
    }
  }, [enabled]);

  useEffect(() => {
    if (!inView) return;
    let interval: ReturnType<typeof setInterval> | null = null;
    if (revealedTextRef.current !== text) {
      revealedTextRef.current = text;
      let idx = 0;
      interval = setInterval(() => {
        idx += 1;
        setRevealedWords(idx);
        if (idx >= words.length && interval) clearInterval(interval);
      }, 75);
    }

    if (autoSpeak && enabled && spokenLangRef.current !== lang && !isIntroBlocking()) {
      const timer = setTimeout(() => {
        if (isIntroBlocking()) return;
        spokenLangRef.current = lang;
        speak(text, isAr ? "ar" : "en", { id });
      }, 450);
      return () => {
        if (interval) clearInterval(interval);
        clearTimeout(timer);
      };
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [inView, autoSpeak, enabled, text, isAr, lang, id, words.length]);

  const variantClass =
    variant === "inline" ? "is-inline" : variant === "chat" ? "is-chat" : "is-center";
  const isSpeaking = speakingId === id;
  const activeWordLimit = isSpeaking
    ? Math.max(1, Math.ceil(speakingProgress * words.length))
    : revealedWords;

  return (
    <div ref={ref} className={`buddy-seat ${variantClass} ${className}`}>
      <span className="buddy-seat-spot" data-buddy-seat="" aria-hidden="true" />
      <p className="buddy-say min-w-0 flex-1 text-[13px] sm:text-sm">
        {words.map((word, idx) => (
          <span
            key={idx}
            className={
              isSpeaking
                ? idx < activeWordLimit
                  ? "said speaking-word"
                  : undefined
                : idx < revealedWords
                  ? "said"
                  : undefined
            }
          >
            {word}
            {idx < words.length - 1 ? " " : ""}
          </span>
        ))}
      </p>
      {isVoiceSupported() && (
        <button
          type="button"
          onClick={() => {
            setRevealedWords(words.length);
            toggleSpeak(text, isAr ? "ar" : "en", id);
          }}
          aria-label={
            isSpeaking
              ? isAr
                ? "إيقاف القراءة الصوتية"
                : "Stop voice narration"
              : isAr
                ? "استمع للتعليق الصوتي"
                : "Listen to note"
          }
          title={
            isSpeaking
              ? isAr
                ? "إيقاف الصوت"
                : "Stop audio"
              : isAr
                ? "استمع بالصوت"
                : "Listen"
          }
          className={`inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-full border px-2.5 text-[11px] font-medium transition-colors ${
            isSpeaking
              ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
              : "border-[var(--rule)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--ink)]"
          }`}
        >
          {isSpeaking ? (
            <>
              <VoiceEqualizer active />
              <Square className="h-2.5 w-2.5 fill-current" />
            </>
          ) : (
            <Volume2 className="h-3.5 w-3.5" />
          )}
        </button>
      )}
    </div>
  );
}
