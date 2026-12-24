import React, { useEffect, useRef } from 'react';
import { ArrowRight, ArrowLeft, Mail } from 'lucide-react';
import { HeroGraphic } from './HeroGraphic';
import { TechLogo } from './TechBrandIcons';
import { Language, ProjectItem, TECH_STACK, UI_COPY } from '../data/portfolioData';

interface HeroSectionProps {
  lang: Language;
  projects: ProjectItem[];
  selectedStack: string | null;
  onSelectStack: (stackId: string | null) => void;
  onSelectProject: (project: ProjectItem) => void;
  onOpenContact: () => void;
}

export function HeroSection({
  lang,
  projects,
  selectedStack,
  onSelectStack,
  onSelectProject,
  onOpenContact,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const targetRef = useRef({ nx: 0, ny: 0, gx: 62, gy: 42 });
  const currentRef = useRef({ nx: 0, ny: 0, gx: 62, gy: 42 });
  const velRef = useRef({ vx: 0, vy: 0 });
  const isHoveringRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  const copy = UI_COPY[lang];
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  // Spring-damped multi-axis rAF animation with subtle idle drift & dynamic glare angle
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (prefersReduced.matches) return;

    const startTime = performance.now();

    const animate = (now: number) => {
      if (prefersReduced.matches) {
        rafRef.current = null;
        return;
      }

      const cur = currentRef.current;
      const vel = velRef.current;
      const elapsed = (now - startTime) * 0.001;

      // Blend subtle multi-axis idle orbit drift when pointer is outside the hero
      const targetNx = isHoveringRef.current
        ? targetRef.current.nx
        : Math.sin(elapsed * 0.55) * 0.22;
      const targetNy = isHoveringRef.current
        ? targetRef.current.ny
        : Math.cos(elapsed * 0.42) * 0.16;
      const targetGx = isHoveringRef.current
        ? targetRef.current.gx
        : 58 + Math.sin(elapsed * 0.55) * 14;
      const targetGy = isHoveringRef.current
        ? targetRef.current.gy
        : 44 + Math.cos(elapsed * 0.42) * 10;

      // Critically damped spring for smooth multi-axis inertia
      const stiffness = 0.09;
      const damping = 0.72;

      vel.vx = (vel.vx + (targetNx - cur.nx) * stiffness) * damping;
      vel.vy = (vel.vy + (targetNy - cur.ny) * stiffness) * damping;

      cur.nx += vel.vx;
      cur.ny += vel.vy;
      cur.gx += (targetGx - cur.gx) * 0.09;
      cur.gy += (targetGy - cur.gy) * 0.09;

      // Subtle roll/banking on the Z-axis derived from combined X/Y tilt
      const rz = cur.nx * cur.ny * -4.2 + cur.nx * 1.4;
      const speed = Math.min(1, Math.hypot(vel.vx, vel.vy) * 18);
      const glareOpacity = 0.42 + Math.min(0.42, Math.hypot(cur.nx, cur.ny) * 0.28 + speed * 0.2);
      const angle = 118 + cur.nx * 26 - cur.ny * 18;

      el.style.setProperty('--hero-nx', cur.nx.toFixed(4));
      el.style.setProperty('--hero-ny', cur.ny.toFixed(4));
      el.style.setProperty('--hero-rz', rz.toFixed(3));
      el.style.setProperty('--hero-gx', `${cur.gx.toFixed(2)}%`);
      el.style.setProperty('--hero-gy', `${cur.gy.toFixed(2)}%`);
      el.style.setProperty('--hero-stack-gx', `${cur.gx.toFixed(2)}%`);
      el.style.setProperty('--hero-glare-opacity', glareOpacity.toFixed(3));
      el.style.setProperty('--hero-angle', `${angle.toFixed(1)}deg`);

      rafRef.current = window.requestAnimationFrame(animate);
    };

    rafRef.current = window.requestAnimationFrame(animate);

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReduced.matches || e.pointerType === 'touch') return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      isHoveringRef.current = true;
      const rx = (e.clientX - rect.left) / rect.width;
      const ry = (e.clientY - rect.top) / rect.height;

      targetRef.current.nx = Math.max(-1, Math.min(1, (rx - 0.5) * 2));
      targetRef.current.ny = Math.max(-1, Math.min(1, (ry - 0.5) * 2));
      targetRef.current.gx = Math.max(0, Math.min(100, rx * 100));
      targetRef.current.gy = Math.max(0, Math.min(100, ry * 100));
    };

    const handlePointerLeave = () => {
      isHoveringRef.current = false;
    };

    el.addEventListener('pointermove', handlePointerMove, { passive: true });
    el.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      el.removeEventListener('pointermove', handlePointerMove);
      el.removeEventListener('pointerleave', handlePointerLeave);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const scrollToWork = () => {
    const el = document.getElementById('work');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeTechObj = TECH_STACK.find((item) => item.id === selectedStack);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="hero-3d-root relative overflow-hidden pt-6 sm:pt-10 pb-8"
    >
      {/* Depth Layer 0: Perspective-tilted Isometric Grid, Ambient Horizon & Dynamic Spotlight */}
      <div
        className="hero-3d-grid absolute -inset-10 hero-grid-pattern opacity-45 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="hero-3d-horizon absolute inset-0 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="hero-3d-spotlight absolute inset-0 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Depth Layer 1: Multi-Plane Typography Stack */}
          <div className="hero-3d-copy lg:col-span-6 space-y-5 z-10">
            <p className="hero-copy-layer-back text-xs sm:text-sm font-medium text-lime tracking-wide">
              {copy.hero.availability}
            </p>

            <h1 className="hero-copy-layer-front text-4xl sm:text-5xl xl:text-[56px] font-extrabold tracking-tight leading-[1.08] text-ink [text-wrap:balance]">
              {copy.hero.headlineStart}
              <br />
              {copy.hero.headlineLine2Prefix}{' '}
              <span className="text-lime">{copy.hero.headlineAccent}</span>
            </h1>

            <div className="hero-copy-layer-mid flex items-center gap-4 pt-1">
              <span className="text-lg sm:text-2xl font-semibold text-ink-secondary whitespace-nowrap">
                {copy.hero.role}
              </span>
              <span className="h-px flex-1 max-w-[130px] bg-lime/60" aria-hidden="true" />
            </div>

            <p className="hero-copy-layer-back text-sm sm:text-base text-ink-muted max-w-lg leading-relaxed">
              {copy.hero.lead}
            </p>

            <div className="hero-copy-layer-front flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={scrollToWork}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-lime hover:bg-lime-bright text-canvas text-sm font-bold shadow-[0_0_24px_rgba(184,241,34,0.22)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              >
                <span>{copy.hero.ctaPrimary}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-surface hover:bg-surface-elevated border border-white/15 hover:border-white/30 text-ink text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime cursor-pointer"
              >
                <Mail className="w-4 h-4 text-ink-muted" />
                <span>{copy.hero.ctaSecondary}</span>
              </button>
            </div>
          </div>

          {/* Depth Layer 2: Deep 3D Interactive Developer Workspace */}
          <div className="lg:col-span-6 flex items-stretch">
            <HeroGraphic
              projects={projects}
              lang={lang}
              onSelectProject={onSelectProject}
            />
          </div>
        </div>

        {/* Depth Layer 3: Subtle 3D Tilted Tech Stack Strip with Cursor-Tracked Glare */}
        <div id="stack" className="mt-8 sm:mt-10 scroll-mt-24">
          <div className="hero-3d-stack relative bg-surface/95 border border-white/[0.08] rounded-xl overflow-hidden shadow-[0_18px_48px_rgba(0,0,0,0.45)]">
            <div
              className="hero-3d-stack-glare absolute inset-0 pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-white/[0.07]">
              {TECH_STACK.map((tech) => {
                const isSelected = selectedStack === tech.id;
                return (
                  <button
                    key={tech.id}
                    type="button"
                    onClick={() => onSelectStack(isSelected ? null : tech.id)}
                    aria-pressed={isSelected}
                    className={`group flex items-center justify-center gap-2.5 px-4 py-3.5 sm:py-4 text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-lime ${
                      isSelected
                        ? 'bg-lime/12 text-lime'
                        : 'text-ink-secondary hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    <TechLogo id={tech.id} className="w-6 h-6 shrink-0" />
                    <span className="whitespace-nowrap">{tech.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {activeTechObj && (
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-4 py-2 rounded-lg bg-surface border border-lime/30 text-xs sm:text-sm">
              <div className="flex items-center gap-2 text-ink-secondary">
                <span className="font-semibold text-lime">{activeTechObj.name}</span>
                <span aria-hidden="true">·</span>
                <span>{lang === 'ar' ? activeTechObj.roleAr : activeTechObj.role}</span>
                <span aria-hidden="true" className="hidden sm:inline">—</span>
                <span className="hidden sm:inline text-ink-muted">
                  {lang === 'ar' ? activeTechObj.descriptionAr : activeTechObj.description}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onSelectStack(null)}
                className="text-xs font-medium text-lime hover:underline cursor-pointer"
              >
                {copy.projects.clearFilter}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
