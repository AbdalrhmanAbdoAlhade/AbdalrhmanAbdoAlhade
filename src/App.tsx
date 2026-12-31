import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, LazyMotion, MotionConfig, useReducedMotion } from 'motion/react';
import * as m from 'motion/react-m';
import { ChapterIndex, Navbar } from './components/Navbar';
import { FADE_QUICK, SPRING_CHAPTER, SPRING_SHEET, SPRING_SNAPPY } from './lib/springs';

const loadMotionFeatures = () => import('./lib/motionFeatures').then((res) => res.default);
import { WorkSlide } from './components/WorkSlide';
import { CraftSlide } from './components/CraftSlide';
import { AboutSlide } from './components/AboutSlide';
import { ProcessSlide } from './components/ProcessSlide';
import { DialogueFooterSlide } from './components/DialogueFooterSlide';
import { ArchiveOverlay } from './components/ArchiveOverlay';
import { ContactModal, ProjectModal } from './components/PortfolioModals';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { CvModal } from './components/CvModal';
import {
  FALLBACK_PROJECTS,
  fetchPortfolioProjects,
  Language,
  ProjectItem,
} from './data/portfolioData';

const CHAPTER_IDS: Array<{ index: ChapterIndex; slug: string; labelEn: string; labelAr: string }> = [
  { index: 0, slug: 'work', labelEn: 'Work', labelAr: 'الأعمال' },
  { index: 1, slug: 'craft', labelEn: 'Craft', labelAr: 'المهارات' },
  { index: 2, slug: 'about', labelEn: 'About', labelAr: 'عني' },
  { index: 3, slug: 'process', labelEn: 'Process', labelAr: 'المنهجية' },
  { index: 4, slug: 'contact', labelEn: 'Contact', labelAr: 'تواصل' },
];

const SLUG_TO_CHAPTER: Record<string, ChapterIndex> = {
  work: 0,
  craft: 1,
  about: 2,
  process: 3,
  contact: 4,
};

const LANG_STORAGE_KEY = 'aa_portfolio_lang_v2';

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'ar') return saved;
  } catch {
    // Ignore storage errors in restricted contexts
  }
  return 'en';
}

function canScrollInsideContainer(target: EventTarget | null, deltaY: number): boolean {
  let el = target instanceof HTMLElement ? target : null;
  while (el && el !== document.body && el !== document.documentElement) {
    const isMarked = el.dataset.scrollContainer === 'true';
    const style = window.getComputedStyle(el);
    const overflowY = style.overflowY;
    const isScrollable = (overflowY === 'auto' || overflowY === 'scroll') && el.scrollHeight > el.clientHeight + 2;

    if (isScrollable) {
      if (deltaY > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 2) {
        return true;
      }
      if (deltaY < 0 && el.scrollTop > 2) {
        return true;
      }
      if (isMarked) {
        return el.scrollTop > 0 && el.scrollTop + el.clientHeight < el.scrollHeight;
      }
    }
    el = el.parentElement;
  }
  return false;
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [activeChapter, setActiveChapter] = useState<ChapterIndex>(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [menuOpen, setMenuOpen] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [projects, setProjects] = useState<ProjectItem[]>(FALLBACK_PROJECTS);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [pendingProjectId, setPendingProjectId] = useState<string | null>(null);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState('');
  const [contactPresetScope, setContactPresetScope] = useState<string[]>([]);
  const [mobileJumpOpen, setMobileJumpOpen] = useState(false);
  const shouldReduce = useReducedMotion();

  const wheelLockRef = useRef(false);
  const wheelAccumRef = useRef(0);
  const wheelResetTimerRef = useRef<number | null>(null);
  const touchStartRef = useRef<{
    x: number;
    y: number;
    inCarousel: boolean;
    target: EventTarget | null;
    startScrollTop: number;
    startMaxScroll: number;
    time: number;
  } | null>(null);
  const hashReadyRef = useRef(false);

  const isLightTheme = activeChapter === 2 || activeChapter === 4;
  const anyOverlayOpen =
    menuOpen || archiveOpen || cvOpen || Boolean(selectedProject) || contactModalOpen;

  // Dynamic canonical URL and og:url for SPA SEO
  useEffect(() => {
    const baseUrl = `${window.location.origin}${window.location.pathname}`;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = baseUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = baseUrl;
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    let active = true;
    fetchPortfolioProjects().then(({ projects: loaded }) => {
      if (!active) return;
      setProjects(loaded);
    });
    return () => {
      active = false;
    };
  }, []);

  // Read shareable URL hash on mount and browser back/forward
  useEffect(() => {
    const applyHash = () => {
      const raw = window.location.hash.replace(/^#/, '').trim();
      if (!raw) return;

      if (raw === 'archive') {
        setArchiveOpen(true);
        setCvOpen(false);
        setSelectedProject(null);
        return;
      }

      if (raw === 'cv') {
        setCvOpen(true);
        setArchiveOpen(false);
        setSelectedProject(null);
        return;
      }

      if (raw.startsWith('project/')) {
        const projId = decodeURIComponent(raw.slice('project/'.length));
        setPendingProjectId(projId);
        return;
      }

      if (raw in SLUG_TO_CHAPTER) {
        const idx = SLUG_TO_CHAPTER[raw];
        setArchiveOpen(false);
        setCvOpen(false);
        setSelectedProject(null);
        setActiveChapter(idx);
      }
    };

    applyHash();
    hashReadyRef.current = true;
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, []);

  // Open deep-linked project once project list is available
  useEffect(() => {
    if (!pendingProjectId || projects.length === 0) return;
    const match = projects.find((p) => p.id === pendingProjectId);
    if (match) {
      setSelectedProject(match);
      setPendingProjectId(null);
    }
  }, [pendingProjectId, projects]);

  // Keep URL hash synced with current chapter or open modal/drawer
  useEffect(() => {
    if (!hashReadyRef.current || pendingProjectId) return;
    let nextHash = `#${CHAPTER_IDS[activeChapter].slug}`;
    if (selectedProject) {
      nextHash = `#project/${encodeURIComponent(selectedProject.id)}`;
    } else if (cvOpen) {
      nextHash = '#cv';
    } else if (archiveOpen) {
      nextHash = '#archive';
    }
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  }, [activeChapter, selectedProject, cvOpen, archiveOpen, pendingProjectId]);

  const resetPageScroll = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  const selectChapter = useCallback(
    (idx: ChapterIndex) => {
      setMobileJumpOpen(false);
      setActiveChapter((prev) => {
        if (prev === idx) return prev;
        setDirection(idx > prev ? 'next' : 'prev');
        return idx;
      });
      resetPageScroll();
    },
    [resetPageScroll]
  );

  const stepChapter = useCallback(
    (delta: 1 | -1) => {
      if (wheelLockRef.current) return false;
      let changed = false;
      setMobileJumpOpen(false);
      setActiveChapter((prev) => {
        const next = Math.max(0, Math.min(4, prev + delta)) as ChapterIndex;
        if (next !== prev) {
          setDirection(delta > 0 ? 'next' : 'prev');
          changed = true;
          return next;
        }
        return prev;
      });

      if (changed) {
        wheelLockRef.current = true;
        resetPageScroll();
        window.setTimeout(() => {
          wheelLockRef.current = false;
          wheelAccumRef.current = 0;
        }, 520);
      }
      return changed;
    },
    [resetPageScroll]
  );

  // Wheel & touch swipe chapter transitions respecting internal page/container scroll
  useEffect(() => {
    if (anyOverlayOpen) return;

    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) return;
      // Ignore predominantly horizontal wheel gestures (used by carousel scrubbing)
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (Math.abs(e.deltaY) < 4) return;

      // Let inner scrollable containers (like code viewer) scroll naturally
      if (canScrollInsideContainer(e.target, e.deltaY)) {
        wheelAccumRef.current = 0;
        return;
      }

      // Let full-page vertical content (like DialogueFooterSlide or shorter laptop viewports) scroll to edges first
      const scrollTop = window.scrollY;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      if (maxScroll > 12) {
        if (e.deltaY > 0 && scrollTop < maxScroll - 8) {
          wheelAccumRef.current = 0;
          return;
        }
        if (e.deltaY < 0 && scrollTop > 8) {
          wheelAccumRef.current = 0;
          return;
        }
      }

      if (wheelLockRef.current) {
        e.preventDefault();
        return;
      }

      wheelAccumRef.current += e.deltaY;
      if (wheelResetTimerRef.current) {
        window.clearTimeout(wheelResetTimerRef.current);
      }
      wheelResetTimerRef.current = window.setTimeout(() => {
        wheelAccumRef.current = 0;
      }, 220);

      const threshold = 48;
      if (Math.abs(wheelAccumRef.current) >= threshold) {
        const dir: 1 | -1 = wheelAccumRef.current > 0 ? 1 : -1;
        wheelAccumRef.current = 0;
        const moved = stepChapter(dir);
        if (moved) {
          e.preventDefault();
        }
      }
    };

    const getViewportH = () => window.visualViewport?.height || window.innerHeight;

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      const target = e.target as HTMLElement | null;
      const inCarousel = Boolean(target?.closest('[data-carousel-interactive="true"]'));
      const startScrollTop = window.scrollY;
      const startMaxScroll = Math.max(0, document.documentElement.scrollHeight - getViewportH());
      touchStartRef.current = {
        x: t.clientX,
        y: t.clientY,
        inCarousel,
        target: e.target,
        startScrollTop,
        startMaxScroll,
        time: Date.now(),
      };
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const start = touchStartRef.current;
      touchStartRef.current = null;
      if (!start || e.changedTouches.length !== 1) return;
      if (wheelLockRef.current) return;

      const t = e.changedTouches[0];
      const dx = t.clientX - start.x;
      const dy = t.clientY - start.y;
      const absX = Math.abs(dx);
      const absY = Math.abs(dy);
      const elapsed = Math.max(1, Date.now() - start.time);

      // Ignore very slow drags or tiny taps
      if (elapsed > 1200) return;

      // Ignore swipes starting inside the interactive mobile chapter jump menu or buttons
      const targetEl = start.target instanceof HTMLElement ? start.target : null;
      if (targetEl?.closest('[data-mobile-nav="true"]')) return;

      // Horizontal swipe inside the Work carousel should stay inside carousel
      if (start.inCarousel && absX > absY * 0.7) return;

      const scrollTop = window.scrollY;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - getViewportH());
      const isPageScrollable = maxScroll > 40 && start.startMaxScroll > 40;

      // Horizontal swipe outside carousel smoothly advances/retreats chapters (RTL-aware)
      if (!start.inCarousel && absX >= 64 && absX > absY * 1.35) {
        const swipeNext = lang === 'ar' ? dx > 0 : dx < 0;
        stepChapter(swipeNext ? 1 : -1);
        return;
      }

      // Vertical swipe moves between chapters when chapter fits viewport or user swipes at edge
      if (absY >= (isPageScrollable ? 72 : 56) && absY > absX * 1.25) {
        if (canScrollInsideContainer(start.target, -dy)) return;
        const scrollingDown = dy < 0;

        if (isPageScrollable) {
          const edgeTol = 48;
          if (scrollingDown) {
            const startedAtBottom = start.startScrollTop >= start.startMaxScroll - edgeTol;
            const endedAtBottom = scrollTop >= maxScroll - edgeTol;
            if (!startedAtBottom || !endedAtBottom) return;
          } else {
            const startedAtTop = start.startScrollTop <= edgeTol;
            const endedAtTop = scrollTop <= edgeTol;
            if (!startedAtTop || !endedAtTop) return;
          }
        }

        stepChapter(scrollingDown ? 1 : -1);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
      if (wheelResetTimerRef.current) {
        window.clearTimeout(wheelResetTimerRef.current);
      }
    };
  }, [anyOverlayOpen, lang, stepChapter]);

  // Keyboard chapter navigation when overlays are closed
  useEffect(() => {
    if (anyOverlayOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && /INPUT|TEXTAREA|SELECT/.test(target.tagName)) return;

      if (e.key === 'PageDown' || e.key === 'ArrowDown') {
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        if (e.key === 'ArrowDown' && maxScroll > 12 && window.scrollY < maxScroll - 10) return;
        stepChapter(1);
      } else if (e.key === 'PageUp' || e.key === 'ArrowUp') {
        if (e.key === 'ArrowUp' && window.scrollY > 10) return;
        stepChapter(-1);
      } else if (e.key === 'ArrowRight') {
        stepChapter(lang === 'ar' ? -1 : 1);
      } else if (e.key === 'ArrowLeft') {
        stepChapter(lang === 'ar' ? 1 : -1);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [anyOverlayOpen, lang, stepChapter]);

  const handleOpenContact = (subject = '', scopes: string[] = []) => {
    setContactSubject(subject);
    setContactPresetScope(scopes);
    setContactModalOpen(true);
  };

  const handleDiscussProject = (project: ProjectItem) => {
    const inferredScopes: string[] = [];
    const blob = `${project.title} ${project.summary} ${project.stack.join(' ')}`.toLowerCase();
    if (/saas|erp|multi-tenant/.test(blob)) inferredScopes.push('saas');
    if (/zatca|edfapay|payment|mada/.test(blob)) inferredScopes.push('zatca');
    if (/api|laravel|go|backend|sanctum/.test(blob)) inferredScopes.push('api');
    if (project.platformType === 'mobile' || project.platformType === 'both') {
      inferredScopes.push('mobile');
    }
    if (inferredScopes.length === 0) inferredScopes.push('fullstack');

    setSelectedProject(null);
    handleOpenContact(project.title, inferredScopes);
  };

  return (
    <LazyMotion features={loadMotionFeatures} strict>
    <MotionConfig reducedMotion="user">
    <div className="relative min-h-dvh w-full bg-[#0A0A0B] text-[#F7F5F0] overflow-x-hidden">
      {/* Subtle organic paper/film grain */}
      <div className="grain-overlay" aria-hidden="true" />

      <Navbar
        lang={lang}
        activeChapter={activeChapter}
        isLightTheme={isLightTheme}
        menuOpen={menuOpen}
        onToggleLang={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onSelectChapter={selectChapter}
        onOpenArchive={() => setArchiveOpen(true)}
        onOpenContact={() => handleOpenContact('', [])}
      />

      {/* Active Editorial Chapter with interruptible spring transition */}
      <main className="w-full min-h-[100svh] overflow-x-clip">
        <m.div
          key={activeChapter}
          initial={
            shouldReduce
              ? { opacity: 0 }
              : {
                  opacity: 0,
                  y: direction === 'next' ? 28 : -28,
                  scale: 0.992,
                }
          }
          animate={shouldReduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
          transition={shouldReduce ? FADE_QUICK : SPRING_CHAPTER}
          className="w-full min-h-[100svh]"
        >
          {activeChapter === 0 && (
            <WorkSlide
              lang={lang}
              projects={projects}
              onSelectProject={setSelectedProject}
              onOpenArchive={() => setArchiveOpen(true)}
              onNextChapter={() => selectChapter(1)}
            />
          )}

          {activeChapter === 1 && (
            <CraftSlide
              lang={lang}
              onOpenArchive={() => setArchiveOpen(true)}
              onPrevChapter={() => selectChapter(0)}
              onNextChapter={() => selectChapter(2)}
            />
          )}

          {activeChapter === 2 && (
            <AboutSlide
              lang={lang}
              onOpenContact={() => handleOpenContact('', [])}
              onOpenArchive={() => setArchiveOpen(true)}
              onOpenCv={() => setCvOpen(true)}
              onPrevChapter={() => selectChapter(1)}
              onNextChapter={() => selectChapter(3)}
            />
          )}

          {activeChapter === 3 && (
            <ProcessSlide
              lang={lang}
              onPrevChapter={() => selectChapter(2)}
              onNextChapter={() => selectChapter(4)}
            />
          )}

          {activeChapter === 4 && (
            <DialogueFooterSlide
              lang={lang}
              onOpenContact={() => handleOpenContact('', [])}
              onOpenArchive={() => setArchiveOpen(true)}
              onOpenCv={() => setCvOpen(true)}
              onBackToTop={() => selectChapter(0)}
            />
          )}
        </m.div>
      </main>

      {/* Subtle Vertical Chapter Progress Rail (desktop only) */}
      <aside
        aria-label={lang === 'ar' ? 'مؤشر الفصول' : 'Chapter progress'}
        className="hidden lg:flex fixed end-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2.5"
      >
        {CHAPTER_IDS.map((ch) => {
          const active = activeChapter === ch.index;
          return (
            <button
              key={ch.index}
              type="button"
              onClick={() => selectChapter(ch.index)}
              aria-label={lang === 'ar' ? ch.labelAr : ch.labelEn}
              title={lang === 'ar' ? ch.labelAr : ch.labelEn}
              className="group flex items-center gap-2 py-1 cursor-pointer"
            >
              <span
                className={`text-[10px] font-mono tracking-[0.08em] opacity-0 group-hover:opacity-100 transition-opacity ${
                  isLightTheme ? 'text-[#5B5954]' : 'text-[#9E9C96]'
                }`}
              >
                0{ch.index + 1}
              </span>
              <span
                className={`block h-[2px] rounded-full transition-all duration-300 ${
                  active
                    ? 'w-7 bg-[#D63A2E]'
                    : isLightTheme
                    ? 'w-3 bg-[#141416]/25 group-hover:w-5 group-hover:bg-[#141416]/60'
                    : 'w-3 bg-[#F7F5F0]/25 group-hover:w-5 group-hover:bg-[#F7F5F0]/60'
                }`}
              />
            </button>
          );
        })}
      </aside>

      <ArchiveOverlay
        open={archiveOpen}
        lang={lang}
        projects={projects}
        onClose={() => setArchiveOpen(false)}
        onSelectProject={setSelectedProject}
      />

      <ProjectModal
        project={selectedProject}
        lang={lang}
        currentIndex={
          selectedProject ? projects.findIndex((p) => p.id === selectedProject.id) : undefined
        }
        totalCount={projects.length}
        onPrev={() => {
          if (!selectedProject || projects.length === 0) return;
          const idx = projects.findIndex((p) => p.id === selectedProject.id);
          const prevIdx = (idx - 1 + projects.length) % projects.length;
          setSelectedProject(projects[prevIdx]);
        }}
        onNext={() => {
          if (!selectedProject || projects.length === 0) return;
          const idx = projects.findIndex((p) => p.id === selectedProject.id);
          const nextIdx = (idx + 1) % projects.length;
          setSelectedProject(projects[nextIdx]);
        }}
        onClose={() => setSelectedProject(null)}
        onDiscussProject={handleDiscussProject}
      />

      <CvModal
        open={cvOpen}
        lang={lang}
        projects={projects}
        onClose={() => setCvOpen(false)}
      />

      <ContactModal
        open={contactModalOpen}
        lang={lang}
        initialSubject={contactSubject}
        initialScopes={contactPresetScope}
        onClose={() => setContactModalOpen(false)}
      />

      {/* Interactive Mobile Chapter Switcher Bar with quick-jump popover */}
      {!anyOverlayOpen && (
        <div
          data-mobile-nav="true"
          className="lg:hidden fixed safe-fixed-bottom-start z-30 flex flex-col items-start gap-2"
        >
          <AnimatePresence>
            {mobileJumpOpen && (
              <m.div
                key="mobile-jump-menu"
                role="menu"
                aria-label={lang === 'ar' ? 'انتقال سريع للفصول' : 'Quick jump to chapter'}
                initial={shouldReduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
                animate={shouldReduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
                exit={shouldReduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.96 }}
                transition={shouldReduce ? FADE_QUICK : SPRING_SHEET}
                style={{ transformOrigin: 'bottom center' }}
                className={`min-w-[180px] rounded-2xl border p-1.5 backdrop-blur-xl shadow-[0_18px_42px_rgba(0,0,0,0.42)] ${
                  isLightTheme
                    ? 'bg-[#FAF7F2]/95 border-[#141416]/14 text-[#141416]'
                    : 'bg-[#121214]/95 border-[#F7F5F0]/14 text-[#F7F5F0]'
                }`}
              >
                {CHAPTER_IDS.map((ch) => {
                  const isActive = ch.index === activeChapter;
                  return (
                    <button
                      key={ch.slug}
                      type="button"
                      role="menuitem"
                      onClick={() => selectChapter(ch.index)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#D63A2E] text-[#FAF7F2]'
                          : isLightTheme
                          ? 'hover:bg-[#141416]/6 text-[#141416]'
                          : 'hover:bg-[#F7F5F0]/8 text-[#F7F5F0]'
                      }`}
                    >
                      <span
                        className={`font-mono text-[10.5px] tabular-nums ${
                          isActive ? 'text-[#FAF7F2]/85' : 'text-[#D63A2E]'
                        }`}
                      >
                        0{ch.index + 1}
                      </span>
                      <span>{lang === 'ar' ? ch.labelAr : ch.labelEn}</span>
                    </button>
                  );
                })}
              </m.div>
            )}
          </AnimatePresence>

          <nav
            aria-label={lang === 'ar' ? 'التنقل بين الفصول على الهاتف' : 'Mobile chapter navigation'}
            className={`inline-flex items-center gap-1 px-1.5 py-1.5 rounded-full border backdrop-blur-md transition-colors duration-300 shadow-[0_10px_28px_rgba(0,0,0,0.32)] ${
              isLightTheme
                ? 'bg-[#FAF7F2]/94 border-[#141416]/14 text-[#141416]'
                : 'bg-[#121214]/94 border-[#F7F5F0]/16 text-[#F7F5F0]'
            }`}
          >
            <m.button
              type="button"
              whileTap={shouldReduce ? undefined : { scale: 0.88 }}
              transition={SPRING_SNAPPY}
              onClick={() => stepChapter(-1)}
              disabled={activeChapter === 0}
              aria-label={lang === 'ar' ? 'الفصل السابق' : 'Previous chapter'}
              className="w-9 h-9 rounded-full flex items-center justify-center text-sm disabled:opacity-30 cursor-pointer disabled:cursor-default transition-opacity"
            >
              <span aria-hidden="true">↑</span>
            </m.button>

            <m.button
              type="button"
              whileTap={shouldReduce ? undefined : { scale: 0.94 }}
              transition={SPRING_SNAPPY}
              onClick={() => setMobileJumpOpen((prev) => !prev)}
              aria-expanded={mobileJumpOpen}
              className="px-2.5 py-1.5 rounded-full flex items-center gap-1.5 font-mono text-[11px] tabular-nums cursor-pointer"
            >
              <span className="text-[#D63A2E] font-medium">0{activeChapter + 1}</span>
              <span className={isLightTheme ? 'text-[#141416]/80' : 'text-[#F7F5F0]/85'}>
                {lang === 'ar'
                  ? CHAPTER_IDS[activeChapter].labelAr
                  : CHAPTER_IDS[activeChapter].labelEn}
              </span>
            </m.button>

            <m.button
              type="button"
              whileTap={shouldReduce ? undefined : { scale: 0.88 }}
              transition={SPRING_SNAPPY}
              onClick={() => stepChapter(1)}
              disabled={activeChapter === 4}
              aria-label={lang === 'ar' ? 'الفصل التالي' : 'Next chapter'}
              className="w-9 h-9 rounded-full flex items-center justify-center text-sm disabled:opacity-30 cursor-pointer disabled:cursor-default transition-opacity"
            >
              <span aria-hidden="true">↓</span>
            </m.button>
          </nav>
        </div>
      )}

      <FloatingWhatsApp
        lang={lang}
        isLightTheme={isLightTheme}
        hidden={anyOverlayOpen}
      />
    </div>
    </MotionConfig>
    </LazyMotion>
  );
}
