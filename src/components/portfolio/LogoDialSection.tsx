import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useApp } from "@/src/lib/app-context";
import type { NormalizedProject } from "@/src/lib/projects";
import { BuddySeat } from "@/src/components/motion/BuddySystem";

interface LogoDialSectionProps {
  projects: NormalizedProject[];
  onOpenProject: (project: NormalizedProject) => void;
}

const DIAL_RADIUS = 820; // px — wide architectural curvature so adjacent items stay upright & legible
const STEP_DEG = 11.5; // spacing between platforms along the dial rim

export function LogoDialSection({ projects, onOpenProject }: LogoDialSectionProps) {
  const { lang } = useApp();
  const isAr = lang === "ar";
  const stageOuterRef = useRef<HTMLDivElement>(null);
  const manualOverrideUntilRef = useRef<number>(0);
  const dialTouchStartXRef = useRef<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const dialItems = useMemo(() => {
    const withImages = projects.filter((p) => Boolean(p.image));
    const list = withImages.length >= 8 ? withImages : projects;
    return list.slice(0, 12);
  }, [projects]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [imgStage, setImgStage] = useState<Record<string, number>>({});

  useEffect(() => {
    if (activeIndex >= dialItems.length && dialItems.length > 0) {
      setActiveIndex(0);
    }
  }, [activeIndex, dialItems.length]);

  useEffect(() => {
    const outer = stageOuterRef.current;
    if (!outer || dialItems.length <= 1) return;

    const mqMobile = window.matchMedia("(max-width: 767px)");
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let raf = 0;
    const updateFromScroll = () => {
      raf = 0;
      if (mqMobile.matches || mqReduced.matches) return;
      if (performance.now() < manualOverrideUntilRef.current) return;

      const rect = outer.getBoundingClientRect();
      const scrollable = Math.max(1, outer.offsetHeight - window.innerHeight);
      const passed = Math.min(scrollable, Math.max(0, -rect.top));
      const progress = passed / scrollable;
      const nextIdx = Math.min(
        dialItems.length - 1,
        Math.max(0, Math.round(progress * (dialItems.length - 1))),
      );
      setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateFromScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [dialItems.length]);

  const active = dialItems[activeIndex];
  if (!active) return null;

  const stepDeg = isMobile ? 8.5 : STEP_DEG;
  const dialRotation = -activeIndex * stepDeg;

  const jumpTo = (idx: number) => {
    const clamped = Math.max(0, Math.min(dialItems.length - 1, idx));
    setActiveIndex(clamped);

    // Sync desktop scroll position smoothly so scrolling right afterward does not jump back
    const outer = stageOuterRef.current;
    if (outer && window.innerWidth >= 768 && dialItems.length > 1) {
      manualOverrideUntilRef.current = performance.now() + 750;
      const rect = outer.getBoundingClientRect();
      const outerTop = window.scrollY + rect.top;
      const scrollable = Math.max(1, outer.offsetHeight - window.innerHeight);
      const targetY = outerTop + (clamped / (dialItems.length - 1)) * scrollable;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: targetY, behavior: reduced ? "auto" : "smooth" });
    }
  };

  const activeIdKey = String(active.id);
  const currentStage = imgStage[activeIdKey] ?? 0;
  const activeSources = [active.image, active.mockupImage].filter(
    (v): v is string => Boolean(v),
  );
  const activeImgSrc = activeSources[currentStage] ?? null;

  return (
    <section
      id="dial"
      ref={stageOuterRef}
      aria-labelledby="dial-title"
      className="relative border-t border-[var(--rule)] md:h-[230svh]"
    >
      <div className="md:sticky md:top-0 md:flex md:h-[100svh] md:flex-col md:justify-between md:overflow-hidden">
        {/* Top Header + Buddy */}
        <div className="wrap pt-12 pb-3 sm:pt-20">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-2 text-sm font-medium text-[var(--ink)]">
              <span className="font-mono text-xs font-bold tabular-nums text-[var(--accent)]">
                02
              </span>
              <span aria-hidden="true" className="text-[var(--faint)]">
                /
              </span>
              <h2 id="dial-title">
                {isAr ? "منصات مختارة من بيئة الإنتاج" : "Select Client & SaaS Platforms"}
              </h2>
            </div>

            <BuddySeat
              variant="inline"
              ar="مرّر أو اختر أي منصة على القرص الدوّار لمعاينة تفاصيلها."
              en="Scroll or select any platform along the dial to inspect its live details."
            />
          </div>
        </div>

        {/* Center Mat-Framed Active Showcase */}
        <div className="wrap relative z-10 grid min-h-0 flex-1 items-center gap-6 py-4 md:grid-cols-[1.08fr_0.92fr] md:gap-10">
          <button
            type="button"
            onClick={() => onOpenProject(active)}
            className="group w-full cursor-pointer overflow-hidden rounded-[var(--radius-media)] border border-[var(--rule)] bg-[var(--chip)] p-3.5 text-start transition-colors hover:border-[var(--accent)]/60 sm:p-5"
          >
            <div className="brackets relative aspect-[16/10] max-h-[42svh] w-full overflow-hidden rounded-xl bg-[var(--wash)]">
              {activeImgSrc ? (
                <img
                  src={activeImgSrc}
                  alt={active.title}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setImgStage((prev) => ({
                      ...prev,
                      [activeIdKey]: (prev[activeIdKey] ?? 0) + 1,
                    }))
                  }
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                <div
                  className={`grid h-full w-full place-items-center bg-gradient-to-br ${active.placeholderBg} text-5xl`}
                >
                  {active.icon}
                </div>
              )}
            </div>
          </button>

          <div key={active.id} className="animate-fade-soft flex min-w-0 flex-col justify-center">
            <div className="flex items-center gap-3 font-mono text-xs text-[var(--muted)] tabular-nums">
              <span className="font-bold text-[var(--accent)]">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>
              <span aria-hidden="true">/</span>
              <span>{String(dialItems.length).padStart(2, "0")}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{isAr ? active.primaryTypeAr : active.primaryType}</span>
            </div>

            <h3 className="mt-2.5 text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
              {active.title}
            </h3>

            <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[var(--muted)] sm:text-[15px]">
              {active.shortDescription || active.description}
            </p>

            {active.techStack.length > 0 && (
              <div
                dir="ltr"
                className="mt-3.5 flex flex-wrap gap-x-2.5 gap-y-1 font-mono text-xs text-[var(--muted)]"
              >
                {active.techStack.slice(0, 5).map((tech, i) => (
                  <span key={tech}>
                    {i > 0 ? "· " : ""}
                    <span className="text-[var(--ink)]">{tech}</span>
                  </span>
                ))}
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => onOpenProject(active)}
                data-metal=""
                className="inline-flex min-h-[42px] items-center gap-2 rounded-[var(--radius-button)] px-4 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 sm:min-h-0 sm:px-5"
              >
                <span>{isAr ? "تفاصيل المشروع" : "Open Case Study"}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              {active.liveLink && (
                <a
                  href={active.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-[var(--radius-button)] border border-[var(--rule)] px-3.5 py-2.5 text-sm font-medium text-[var(--muted)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)] whitespace-nowrap shrink-0 sm:min-h-0 sm:px-4"
                >
                  <span>{isAr ? "زيارة المنصة" : "Live Site"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}

              <div className="ms-auto flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => jumpTo(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label={isAr ? "السابق" : "Previous"}
                  className="grid h-10 w-10 place-items-center rounded-full border border-[var(--rule)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] disabled:opacity-35"
                >
                  {isAr ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => jumpTo(activeIndex + 1)}
                  disabled={activeIndex === dialItems.length - 1}
                  aria-label={isAr ? "التالي" : "Next"}
                  className="grid h-10 w-10 place-items-center rounded-full border border-[var(--rule)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] disabled:opacity-35"
                >
                  {isAr ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Curved Architectural Rotary Dial Arc (isolated LTR coordinate math) */}
        <div
          dir="ltr"
          onTouchStart={(e) => {
            dialTouchStartXRef.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (dialTouchStartXRef.current === null) return;
            const endX = e.changedTouches[0]?.clientX;
            const startX = dialTouchStartXRef.current;
            dialTouchStartXRef.current = null;
            if (typeof endX !== "number") return;
            const dx = endX - startX;
            if (Math.abs(dx) < 35) return;
            jumpTo(dx < 0 ? activeIndex + 1 : activeIndex - 1);
          }}
          className="relative mt-4 h-36 w-full shrink-0 overflow-hidden border-t border-[var(--rule)] bg-[var(--canvas)] sm:mt-0 sm:h-40"
        >
          {/* Center Top Needle */}
          <div
            aria-hidden="true"
            style={{ left: "50%", transform: "translateX(-50%)" }}
            className="pointer-events-none absolute top-0 z-30 h-6 w-[1.5px] bg-[var(--ink)]"
          />
          <div
            aria-hidden="true"
            style={{ left: "50%", transform: "translateX(-50%)" }}
            className="pointer-events-none absolute top-6 z-30 h-2 w-2 rounded-full bg-[var(--accent)]"
          />

          {/* Subtle Left & Right Edge Fades */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-7 bg-gradient-to-r from-[var(--canvas)] to-transparent sm:w-28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-7 bg-gradient-to-l from-[var(--canvas)] to-transparent sm:w-28"
          />

          {/* Static Centering Wrapper (no Tailwind translate conflict) */}
          <div
            style={{
              left: "50%",
              top: "1.75rem",
              width: `${DIAL_RADIUS * 2}px`,
              height: `${DIAL_RADIUS * 2}px`,
              transform: "translateX(-50%)",
            }}
            className="pointer-events-none absolute"
          >
            {/* Pure Rotating Dial Ring */}
            <div
              className="h-full w-full rounded-full border border-[var(--rule)] bg-[var(--wash)] shadow-[inset_0_12px_32px_rgba(0,0,0,0.03)] transition-transform duration-500 ease-out"
              style={{
                transform: `rotate(${dialRotation}deg)`,
                transformOrigin: "center center",
              }}
            >
              {dialItems.map((item, idx) => {
                const angle = idx * stepDeg;
                const isCurrent = idx === activeIndex;
                const shortName = item.title.split(/[-–—(]/)[0].trim();
                return (
                  <div
                    key={item.id}
                    style={{
                      left: "50%",
                      top: 0,
                      width: 0,
                      height: `${DIAL_RADIUS}px`,
                      transform: `rotate(${angle}deg)`,
                      transformOrigin: "bottom center",
                    }}
                    className="pointer-events-none absolute"
                  >
                    <button
                      type="button"
                      onClick={() => jumpTo(idx)}
                      style={{ transform: "translateX(-50%)" }}
                      className={`pointer-events-auto flex w-28 cursor-pointer flex-col items-center pt-2 transition-opacity duration-300 sm:w-36 ${
                        isCurrent
                          ? "text-[var(--ink)] opacity-100"
                          : "text-[var(--muted)] opacity-55 hover:opacity-95"
                      }`}
                    >
                      <span
                        className={`block w-[1.5px] transition-all duration-300 ${
                          isCurrent ? "h-5 bg-[var(--accent)]" : "h-3 bg-[var(--faint)]"
                        }`}
                      />
                      <span className="mt-2 font-mono text-[10px] tabular-nums text-[var(--muted)]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="mt-0.5 max-w-[104px] truncate text-xs font-semibold whitespace-nowrap sm:max-w-[130px] sm:text-[13px]">
                        {shortName}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
