import { useEffect, useRef, useState } from "react";

interface ScrollMotionTextProps {
  text: string;
  mutedTail?: string;
  className?: string;
  as?: "h1" | "h2" | "p";
}

/**
 * Splits prose into word spans and progressively illuminates them from muted to full ink
 * as the section scrolls through the reading zone (matching adamperlis.com's motion text).
 */
export function ScrollMotionText({
  text,
  mutedTail,
  className = "",
  as: Tag = "p",
}: ScrollMotionTextProps) {
  const ref = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0.2);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      // Start revealing at 88% vh, finish by 36% vh
      const start = vh * 0.88;
      const end = vh * 0.34;
      const raw = (start - rect.top) / Math.max(1, start - end);
      setProgress(Math.min(1, Math.max(0.18, raw)));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const primaryWords = text.trim().split(/\s+/);
  const tailWords = mutedTail ? mutedTail.trim().split(/\s+/) : [];
  const totalWords = primaryWords.length + tailWords.length;
  const activeCount = Math.ceil(progress * totalWords);

  return (
    <Tag
      ref={ref as React.RefObject<never>}
      className={`text-balance leading-[1.35] ${className}`}
    >
      {primaryWords.map((word, idx) => {
        const lit = idx < activeCount;
        return (
          <span
            key={`p-${idx}`}
            className="transition-colors duration-200"
            style={{ color: lit ? "var(--ink)" : "var(--muted)" }}
          >
            {word}
            {idx < primaryWords.length - 1 || tailWords.length > 0 ? " " : ""}
          </span>
        );
      })}
      {tailWords.map((word, idx) => {
        const globalIdx = primaryWords.length + idx;
        const lit = globalIdx < activeCount;
        return (
          <span
            key={`t-${idx}`}
            className="transition-colors duration-200"
            style={{ color: lit ? "var(--muted)" : "var(--faint)" }}
          >
            {word}
            {idx < tailWords.length - 1 ? " " : ""}
          </span>
        );
      })}
    </Tag>
  );
}
