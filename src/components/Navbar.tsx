import React, { useEffect } from 'react';
import { AnimatePresence, useReducedMotion } from 'motion/react';
import * as m from 'motion/react-m';
import { ArrowUpRight } from 'lucide-react';
import { SocialIcon } from './TechBrandIcons';
import { Language, PROFILE } from '../data/portfolioData';
import { FADE_QUICK, SPRING_CHAPTER } from '../lib/springs';

export type ChapterIndex = 0 | 1 | 2 | 3 | 4;

interface NavbarProps {
  lang: Language;
  activeChapter: ChapterIndex;
  isLightTheme: boolean;
  menuOpen: boolean;
  onToggleLang: () => void;
  onToggleMenu: () => void;
  onSelectChapter: (index: ChapterIndex) => void;
  onOpenArchive: () => void;
  onOpenContact: () => void;
}

const CHAPTER_LABELS: Record<Language, Array<{ short: string; full: string }>> = {
  en: [
    { short: 'Work', full: 'Selected Work' },
    { short: 'Craft', full: 'Roles & Craft' },
    { short: 'About', full: 'The Engineer' },
    { short: 'Process', full: 'The Process' },
    { short: 'Contact', full: 'The Dialogue' },
  ],
  ar: [
    { short: 'الأعمال', full: 'أعمال مختارة' },
    { short: 'المهارات', full: 'الخبرات والتقنيات' },
    { short: 'عني', full: 'المهندس' },
    { short: 'المنهجية', full: 'منهجية العمل' },
    { short: 'تواصل', full: 'لنتحدث' },
  ],
};

export function Navbar({
  lang,
  activeChapter,
  isLightTheme,
  menuOpen,
  onToggleLang,
  onToggleMenu,
  onSelectChapter,
  onOpenArchive,
  onOpenContact,
}: NavbarProps) {
  const shouldReduce = useReducedMotion();
  const labels = CHAPTER_LABELS[lang];
  const inkPrimary = isLightTheme && !menuOpen ? 'text-[#141416]' : 'text-[#F7F5F0]';
  const inkMuted = isLightTheme && !menuOpen ? 'text-[#5B5954]' : 'text-[#9E9C96]';
  const sepColor = isLightTheme && !menuOpen ? 'text-[#141416]/20' : 'text-[#F7F5F0]/20';
  const hoverInk = isLightTheme && !menuOpen ? 'hover:text-[#141416]' : 'hover:text-[#F7F5F0]';

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onToggleMenu();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen, onToggleMenu]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 flex items-center justify-between gap-4 safe-header pb-5 transition-colors duration-300 ${inkPrimary}`}
      >
        {/* Zone 1: Minimal social links */}
        <div className="flex items-center gap-4 shrink-0">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className={`opacity-65 hover:opacity-100 hover:-translate-y-0.5 transition-all duration-200 ${inkPrimary}`}
          >
            <SocialIcon name="github" className="w-[18px] h-[18px]" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className={`opacity-65 hover:opacity-100 hover:-translate-y-0.5 transition-all duration-200 ${inkPrimary}`}
          >
            <SocialIcon name="linkedin" className="w-[18px] h-[18px]" />
          </a>
          <a
            href={PROFILE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className={`opacity-65 hover:opacity-100 hover:-translate-y-0.5 transition-all duration-200 ${inkPrimary}`}
          >
            <SocialIcon name="whatsapp" className="w-[18px] h-[18px]" />
          </a>
          <a
            href={PROFILE.youtube}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className={`hidden sm:inline-flex opacity-65 hover:opacity-100 hover:-translate-y-0.5 transition-all duration-200 ${inkPrimary}`}
          >
            <SocialIcon name="youtube" className="w-[18px] h-[18px]" />
          </a>
        </div>

        {/* Zone 2: Minimal centered chapter switcher */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل بين الفصول' : 'Chapter navigation'}
          className="hidden md:flex items-center gap-3 absolute left-1/2 -translate-x-1/2"
        >
          {labels.map((item, idx) => {
            const chapterIdx = idx as ChapterIndex;
            const isActive = activeChapter === chapterIdx;
            return (
              <React.Fragment key={item.short}>
                {idx > 0 && (
                  <span aria-hidden="true" className={`text-[10px] select-none ${sepColor}`}>
                    /
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => onSelectChapter(chapterIdx)}
                  className={`font-display text-[12px] tracking-[0.08em] px-1.5 py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 ${
                    lang === 'en' ? 'uppercase font-medium' : 'font-semibold'
                  } ${isActive ? inkPrimary : `${inkMuted} ${hoverInk}`}`}
                >
                  {item.short}
                </button>
              </React.Fragment>
            );
          })}
        </nav>

        {/* Zone 3: Language switcher + minimal animated hamburger */}
        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'en' ? 'Switch to Arabic' : 'Switch to English'}
            className={`text-[11px] font-mono tracking-[0.12em] uppercase px-2 py-1 opacity-75 hover:opacity-100 transition-opacity cursor-pointer whitespace-nowrap shrink-0 ${inkPrimary}`}
          >
            {lang === 'en' ? 'AR' : 'EN'}
          </button>

          <button
            type="button"
            onClick={onToggleMenu}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className={`relative w-9 h-9 flex flex-col items-center justify-center gap-[5px] cursor-pointer ${inkPrimary}`}
          >
            <span
              className={`block w-[22px] h-[1.75px] bg-current rounded-full transition-all duration-300 origin-center ${
                menuOpen ? 'translate-y-[6.75px] rotate-45' : ''
              }`}
            />
            <span
              className={`block w-[22px] h-[1.75px] bg-current rounded-full transition-all duration-200 ${
                menuOpen ? 'opacity-0 scale-x-0' : ''
              }`}
            />
            <span
              className={`block w-[22px] h-[1.75px] bg-current rounded-full transition-all duration-300 origin-center ${
                menuOpen ? '-translate-y-[6.75px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </header>

      {/* Full-Screen Editorial Navigation Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <m.div
            key="nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label={lang === 'ar' ? 'قائمة الموقع' : 'Site navigation'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={FADE_QUICK}
            className="fixed inset-0 z-40 bg-[#0A0A0B]/98 backdrop-blur-md flex items-center safe-menu-overlay overflow-y-auto"
          >
            <m.div
              initial={shouldReduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
              animate={shouldReduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={shouldReduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
              transition={shouldReduce ? FADE_QUICK : SPRING_CHAPTER}
              className="w-full max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12 items-end"
            >
          <nav className="flex flex-col gap-2 sm:gap-3">
            {labels.map((item, idx) => {
              const chapterIdx = idx as ChapterIndex;
              const isActive = activeChapter === chapterIdx;
              return (
                <button
                  key={item.full}
                  type="button"
                  onClick={() => {
                    onSelectChapter(chapterIdx);
                    onToggleMenu();
                  }}
                  className={`group flex items-baseline gap-4 w-fit text-start cursor-pointer transition-all duration-200 ${
                    isActive
                      ? 'text-[#F7F5F0] opacity-100'
                      : 'text-[#F7F5F0]/50 hover:text-[#F7F5F0] hover:opacity-100'
                  } ${lang === 'ar' ? 'hover:-translate-x-3' : 'hover:translate-x-3'}`}
                >
                  <span className="font-mono text-xs text-[#D63A2E] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="font-display text-4xl sm:text-6xl lg:text-[68px] font-normal leading-[1.08] tracking-[-0.025em]">
                    {item.full}
                  </span>
                </button>
              );
            })}

            <div className="pt-4 mt-2 border-t border-[#F7F5F0]/10 flex flex-wrap items-center gap-x-8 gap-y-3">
              <button
                type="button"
                onClick={() => {
                  onToggleMenu();
                  onOpenArchive();
                }}
                className="inline-flex items-center gap-2 font-display text-xl sm:text-2xl text-[#F7F5F0]/80 hover:text-[#F7F5F0] transition-colors cursor-pointer"
              >
                <span>{lang === 'ar' ? 'أرشيف المشاريع والـ API' : 'Full Archive & API'}</span>
                <ArrowUpRight className="w-5 h-5 text-[#D63A2E]" />
              </button>

              <button
                type="button"
                onClick={() => {
                  onToggleMenu();
                  onOpenContact();
                }}
                className="inline-flex items-center gap-2 font-display text-xl sm:text-2xl text-[#D63A2E] hover:text-[#E54A3D] transition-colors cursor-pointer"
              >
                <span>{lang === 'ar' ? 'ابدأ مشروعك' : 'Start a Project'}</span>
                <span aria-hidden="true">{lang === 'ar' ? '←' : '→'}</span>
              </button>
            </div>
          </nav>

          <div className="hidden lg:flex flex-col gap-5 pb-2 border-t border-[#F7F5F0]/10 pt-6 text-sm">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#9E9C96] mb-1">
                {lang === 'ar' ? 'البريد المباشر' : 'Direct Email'}
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-[#F7F5F0] hover:text-[#D63A2E] transition-colors"
              >
                {PROFILE.email}
              </a>
            </div>
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#9E9C96] mb-1">
                {lang === 'ar' ? 'واتساب' : 'WhatsApp'}
              </p>
              <a
                href={PROFILE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F7F5F0] hover:text-[#D63A2E] transition-colors tabular-nums"
              >
                {PROFILE.whatsappNumber}
              </a>
            </div>
            <p className="text-xs text-[#9E9C96]">
              {lang === 'ar' ? 'مقرنا مصر — نعمل مع عملاء حول العالم' : 'Based in Egypt — Working Worldwide'}
            </p>
          </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
