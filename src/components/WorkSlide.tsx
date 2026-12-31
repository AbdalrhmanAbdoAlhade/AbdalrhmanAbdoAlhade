import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { ProjectArtwork } from './ProjectArtwork';
import { Language, PROFILE, ProjectItem } from '../data/portfolioData';
import { hapticLight } from '../lib/haptics';

interface WorkSlideProps {
  lang: Language;
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
  onOpenArchive: () => void;
  onNextChapter: () => void;
}

function CarouselCardImage({ project }: { project: ProjectItem }) {
  const [imgIdx, setImgIdx] = useState(0);
  const candidates = useMemo(
    () => [project.imageUrl, project.mockupUrl].filter((u): u is string => Boolean(u)),
    [project.imageUrl, project.mockupUrl]
  );
  const src = candidates[imgIdx];

  if (!src) {
    return <ProjectArtwork id={project.artworkId} />;
  }

  return (
    <img
      src={src}
      alt={project.title}
      referrerPolicy="no-referrer"
      decoding="async"
      draggable={false}
      onError={() => setImgIdx((prev) => prev + 1)}
      className="w-full h-full object-cover select-none transition-transform duration-500 group-hover:scale-[1.03]"
    />
  );
}

export function WorkSlide({
  lang,
  projects,
  onSelectProject,
  onOpenArchive,
  onNextChapter,
}: WorkSlideProps) {
  // Rotate every project returned from the API without slicing or tripling large lists
  const items = useMemo(() => {
    if (projects.length === 0) return [];
    const minSlots = 12;
    if (projects.length >= minSlots) return projects;
    const repeated: ProjectItem[] = [];
    while (repeated.length < minSlots) {
      repeated.push(...projects);
    }
    return repeated;
  }, [projects]);

  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const offsetRef = useRef(0);
  const velocityRef = useRef(0);
  const dragRef = useRef({ active: false, startX: 0, startOffset: 0, moved: false });
  const hoverRef = useRef(false);

  const getStepWidth = () => {
    const vw = window.innerWidth;
    if (vw < 640) return Math.min(vw * 0.78, 320) + 18;
    if (vw < 1024) return 360 + 20;
    return Math.min(vw * 0.28, 430) + 24;
  };

  useEffect(() => {
    if (items.length === 0) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    // Trim stale refs if project count changes after the live API responds
    cardRefs.current.length = items.length;
    offsetRef.current = 0;

    const layout = () => {
      const stage = stageRef.current;
      if (!stage) return;

      const step = getStepWidth();
      const setWidth = items.length * step;
      const vw = stage.clientWidth || window.innerWidth;
      const center = vw / 2;
      const gap = vw < 640 ? 18 : vw < 1024 ? 20 : 24;
      const cardW = step - gap;
      const cullRange = vw * 0.85;

      // Gentle auto-drift when idle
      if (!dragRef.current.active && !hoverRef.current && !prefersReduced) {
        velocityRef.current += (0.52 - velocityRef.current) * 0.04;
        offsetRef.current += velocityRef.current;
      } else if (!dragRef.current.active) {
        velocityRef.current *= 0.9;
        offsetRef.current += velocityRef.current;
      }

      // Keep offset bounded only when idle so active drag deltas stay continuous
      if (!dragRef.current.active) {
        offsetRef.current = ((offsetRef.current % setWidth) + setWidth) % setWidth;
      }
      const viewOffset = ((offsetRef.current % setWidth) + setWidth) % setWidth;

      const cards = cardRefs.current;
      for (let i = 0; i < items.length; i++) {
        const el = cards[i];
        if (!el) continue;

        let raw = ((i * step - viewOffset) % setWidth + setWidth) % setWidth;
        if (raw > setWidth / 2) raw -= setWidth;

        // Skip layout/compositing transforms for cards far outside the viewport
        if (Math.abs(raw) > cullRange) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          continue;
        }

        const rawX = center + raw - cardW / 2;
        const distNorm = raw / (vw * 0.56);
        const absDist = Math.min(Math.abs(distNorm), 1.6);

        // Inverse-fisheye arc: center settles softly back while edges curve gently outward
        const scale = prefersReduced ? 1 : 0.92 + Math.pow(absDist, 1.45) * 0.14;
        const rotY = prefersReduced ? 0 : Math.max(-20, Math.min(20, distNorm * -18));
        const arcY = prefersReduced ? 0 : Math.pow(absDist, 2) * 18;
        const opacity = absDist > 1.38 ? 0 : 1 - Math.max(0, absDist - 0.95) * 1.9;
        const clampedOpacity = Math.max(0, Math.min(1, opacity));

        el.style.width = `${cardW}px`;
        el.style.transform = `translate3d(${rawX}px, ${arcY}px, 0) perspective(1100px) rotateY(${rotY}deg) scale(${scale})`;
        el.style.opacity = String(clampedOpacity);
        el.style.pointerEvents = clampedOpacity > 0.05 ? 'auto' : 'none';
        el.style.zIndex = String(Math.round(20 + absDist * 10));
      }

      rafId = requestAnimationFrame(layout);
    };

    rafId = requestAnimationFrame(layout);
    return () => cancelAnimationFrame(rafId);
  }, [items]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startOffset: offsetRef.current,
      moved: false,
    };
    velocityRef.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 6) {
      dragRef.current.moved = true;
    }
    const nextOffset = dragRef.current.startOffset - dx;
    const rawVelocity = (nextOffset - offsetRef.current) * 0.4;
    velocityRef.current = Math.max(-32, Math.min(32, rawVelocity));
    offsetRef.current = nextOffset;
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const isHorizontalIntent =
      Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;
    if (!isHorizontalIntent) return;
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) > 3) {
      velocityRef.current += delta * 0.09;
      velocityRef.current = Math.max(-28, Math.min(28, velocityRef.current));
    }
  };

  const nudgeCarousel = (dir: -1 | 1) => {
    const step = getStepWidth();
    velocityRef.current = dir * (step * 0.085);
  };

  return (
    <section
      aria-label={lang === 'ar' ? 'أعمال عبدالرحمن عبدالهادي المختارة' : 'Abdalrhman AbdoAlhade — Selected work'}
      className="relative w-full h-full min-h-[100svh] flex flex-col justify-between bg-[#0A0A0B] text-[#F7F5F0] overflow-hidden safe-top-compact safe-bottom-bar-offset"
    >
      {/* Top Centered Display Name */}
      <div className="relative z-20 px-6 text-center editorial-reveal">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9E9C96] mb-2">
          {lang === 'ar'
            ? `01 — جميع المشاريع · ${projects.length}`
            : `01 — All Projects · ${projects.length}`}
        </p>
        <h1
          className={`font-display font-semibold text-[#F7F5F0] text-center leading-[1.02] text-balance ${
            lang === 'ar'
              ? 'text-[clamp(2rem,4.6vw,4rem)]'
              : 'text-[clamp(2.15rem,4.6vw,4.25rem)] uppercase tracking-[0.03em]'
          }`}
        >
          {lang === 'ar' ? PROFILE.nameAr : PROFILE.name}
        </h1>
      </div>

      {/* Full-Bleed Inverse-Fisheye Horizontal Carousel */}
      <div
        ref={stageRef}
        data-carousel-interactive="true"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={() => {
          handlePointerUp();
          hoverRef.current = false;
        }}
        onPointerEnter={() => {
          hoverRef.current = true;
        }}
        onWheel={handleWheel}
        className="relative w-full flex-1 min-h-[260px] sm:min-h-[340px] flex items-center select-none cursor-grab active:cursor-grabbing overflow-hidden my-3 sm:my-4"
        style={{ touchAction: 'pan-y' }}
      >
        {/* Subtle edge vignettes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-30 bg-gradient-to-r from-[#0A0A0B] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-30 bg-gradient-to-l from-[#0A0A0B] to-transparent"
        />

        {items.map((project, idx) => (
          <button
            key={`${project.id}-${idx}`}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            type="button"
            onClick={() => {
              if (!dragRef.current.moved) {
                hapticLight();
                onSelectProject(project);
              }
            }}
            className="group absolute left-0 flex flex-col text-start cursor-pointer bg-transparent border-0 p-0 will-change-transform focus-visible:outline-2 focus-visible:outline-[#D63A2E]"
          >
            <div className="relative w-full aspect-[16/10] overflow-hidden rounded-[10px] bg-[#141418] border border-[#F7F5F0]/10 shadow-[0_24px_60px_rgba(0,0,0,0.62)]">
              <CarouselCardImage project={project} />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
            </div>

            <div className="pt-3.5 px-0.5 w-full">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display text-[17px] sm:text-[18px] font-medium text-[#F7F5F0] truncate leading-tight">
                  {project.title}
                </h2>
                <ArrowUpRight className="w-4 h-4 shrink-0 text-[#D63A2E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <p className="text-[12px] text-[#9E9C96] truncate mt-1">
                <span>{lang === 'ar' ? project.categoryAr : project.category}</span>
                <span aria-hidden="true"> · </span>
                <span className="tabular-nums font-mono">{project.year}</span>
              </p>
            </div>
          </button>
        ))}

        {/* Keyboard & click nudge arrows */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            hapticLight();
            nudgeCarousel(-1);
          }}
          aria-label={lang === 'ar' ? 'المشروع السابق' : 'Previous projects'}
          className="hidden sm:flex absolute left-5 lg:left-8 top-1/2 -translate-y-1/2 z-40 w-10 h-10 rounded-full items-center justify-center bg-[#121214]/80 border border-[#F7F5F0]/15 text-[#F7F5F0] hover:border-[#D63A2E] hover:text-[#D63A2E] transition-colors cursor-pointer backdrop-blur-sm"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            hapticLight();
            nudgeCarousel(1);
          }}
          aria-label={lang === 'ar' ? 'المشروع التالي' : 'Next projects'}
          className="hidden sm:flex absolute right-5 lg:right-8 top-1/2 -translate-y-1/2 z-40 w-10 h-10 rounded-full items-center justify-center bg-[#121214]/80 border border-[#F7F5F0]/15 text-[#F7F5F0] hover:border-[#D63A2E] hover:text-[#D63A2E] transition-colors cursor-pointer backdrop-blur-sm"
        >
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Bottom Centered Role Subtitle & Archive Trigger */}
      <div className="relative z-20 px-6 flex flex-col items-center gap-3 text-center">
        <p
          className={`font-display font-semibold text-[#D63A2E] ${
            lang === 'ar'
              ? 'text-lg sm:text-xl'
              : 'text-[clamp(0.92rem,1.45vw,1.35rem)] uppercase tracking-[0.06em]'
          }`}
        >
          {lang === 'ar'
            ? 'مهندس برمجيات أول Full-Stack'
            : 'Senior Full-Stack Engineer'}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
          <button
            type="button"
            onClick={() => {
              hapticLight();
              onOpenArchive();
            }}
            className="group inline-flex items-center gap-2 text-[13.5px] text-[#9E9C96] hover:text-[#F7F5F0] border-b border-[#F7F5F0]/15 hover:border-[#D63A2E] pb-1 transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>
              {lang === 'ar'
                ? `استعرض كل المشاريع (${projects.length}) وأرشيف +70 موقع`
                : `Explore all ${projects.length} projects & 70+ live sites`}
            </span>
            <span
              aria-hidden="true"
              className="text-[#D63A2E] transition-transform duration-200 group-hover:translate-x-1"
            >
              {lang === 'ar' ? '←' : '→'}
            </span>
          </button>

          <button
            type="button"
            onClick={onNextChapter}
            className="text-[12px] font-mono uppercase tracking-[0.12em] text-[#9E9C96]/80 hover:text-[#F7F5F0] transition-colors cursor-pointer whitespace-nowrap"
          >
            {lang === 'ar' ? 'التالي: المهارات ↓' : 'Next: Craft ↓'}
          </button>
        </div>
      </div>
    </section>
  );
}
