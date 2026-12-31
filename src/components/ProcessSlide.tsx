import React, { useState } from 'react';
import { useReducedMotion } from 'motion/react';
import * as m from 'motion/react-m';
import { Language } from '../data/portfolioData';
import { ENGINEERING_PROCESS } from '../data/extraSectionsData';
import { FADE_QUICK, SPRING_CARD } from '../lib/springs';

interface ProcessSlideProps {
  lang: Language;
  onPrevChapter?: () => void;
  onNextChapter?: () => void;
}

const PROCESS_IMAGES = [
  '/src/assets/images/process_discover_desk_1797776465620.jpg',
  '/src/assets/images/process_architect_blueprint_1797776466141.jpg',
  '/src/assets/images/process_craft_workspace_1797776466199.jpg',
  '/src/assets/images/process_ship_launch_1797776465621.jpg',
];

const SHORT_LABELS: Record<Language, string[]> = {
  en: ['Discover', 'Design', 'Craft', 'Ship'],
  ar: ['اكتشف', 'صمّم', 'نفّذ', 'أطلق'],
};

const STACK_TRANSFORMS = [
  { rotate: -3.2, x: -10, y: 10 },
  { rotate: 2.4, x: 8, y: 2 },
  { rotate: -1.6, x: -4, y: -4 },
  { rotate: 1.4, x: 4, y: -8 },
];

export function ProcessSlide({ lang, onPrevChapter, onNextChapter }: ProcessSlideProps) {
  const [activeStep, setActiveStep] = useState(0);
  const shouldReduce = useReducedMotion();
  const current = ENGINEERING_PROCESS[activeStep];
  const shortLabels = SHORT_LABELS[lang];

  return (
    <section
      aria-label={lang === 'ar' ? 'منهجية العمل' : 'The engineering process'}
      className="w-full min-h-[100svh] bg-[#0A0A0B] text-[#F7F5F0] flex items-center safe-top-roomy safe-bottom-bar-offset safe-inline lg:py-28"
    >
      <div className="w-full max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] gap-12 lg:gap-20 items-center editorial-reveal">
        {/* Left Column: Kinetic Headline + Step Copy + Selector Bar */}
        <div className="flex flex-col items-start min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9E9C96] mb-4">
            <span className="text-[#D63A2E]">04</span> — {lang === 'ar' ? 'المنهجية' : 'The Process'}
          </p>

          <div className="min-h-[112px] sm:min-h-[126px] flex flex-col justify-start">
            <h2
              key={`heading-${activeStep}`}
              className="font-display font-normal text-[clamp(2.2rem,4.3vw,3.85rem)] leading-[1.06] tracking-[-0.03em] text-[#F7F5F0] text-balance editorial-reveal"
            >
              {lang === 'ar' ? current.titleAr : current.titleEn}
            </h2>
          </div>

          <p
            key={`desc-${activeStep}`}
            className="text-[15.5px] sm:text-[17px] font-light leading-[1.68] text-[#C7C5BF] max-w-[520px] mt-4 editorial-reveal"
          >
            {lang === 'ar' ? current.descAr : current.descEn}
          </p>

          {/* Clean unboxed deliverables */}
          <div
            key={`deliv-${activeStep}`}
            className="mt-6 text-[12.5px] text-[#9E9C96] leading-relaxed editorial-reveal"
          >
            {(lang === 'ar' ? current.deliverablesAr : current.deliverablesEn).map(
              (item, idx) => (
                <React.Fragment key={item}>
                  {idx > 0 && (
                    <span aria-hidden="true" className="mx-2 text-[#D63A2E]">
                      ·
                    </span>
                  )}
                  <span className="text-[#E7E5DE]">{item}</span>
                </React.Fragment>
              )
            )}
          </div>

          {/* Step Selector Bar matching ahmedrashwan.design */}
          <div
            role="tablist"
            aria-label={lang === 'ar' ? 'خطوات العمل' : 'Process steps'}
            className="mt-10 pt-4 border-t border-[#F7F5F0]/12 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            {ENGINEERING_PROCESS.map((step, idx) => {
              const isActive = idx === activeStep;
              return (
                <React.Fragment key={step.step}>
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className={`w-4 h-px transition-colors ${
                        idx <= activeStep ? 'bg-[#D63A2E]' : 'bg-[#F7F5F0]/18'
                      }`}
                    />
                  )}
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStep(idx)}
                    className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] py-1 px-0.5 cursor-pointer transition-colors whitespace-nowrap ${
                      isActive
                        ? 'text-[#F7F5F0]'
                        : idx < activeStep
                        ? 'text-[#D4D1C8]/80 hover:text-[#F7F5F0]'
                        : 'text-[#9E9C96]/65 hover:text-[#F7F5F0]'
                    }`}
                  >
                    <span className={isActive ? 'text-[#D63A2E]' : ''}>{step.step}</span>
                    <span>{shortLabels[idx]}</span>
                  </button>
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Right Column: Cumulative Stacked 4:3 Editorial Photos */}
        <div className="flex items-center justify-center lg:justify-end order-first lg:order-last">
          <div className="relative w-full max-w-[490px] aspect-[4/3]">
            {ENGINEERING_PROCESS.map((step, idx) => {
              const isStacked = idx <= activeStep;
              const isCurrent = idx === activeStep;
              const tf = STACK_TRANSFORMS[idx];

              return (
                <m.figure
                  key={step.step}
                  initial={false}
                  animate={
                    isStacked
                      ? {
                          x: shouldReduce ? 0 : tf.x,
                          y: shouldReduce ? 0 : tf.y,
                          rotate: shouldReduce ? 0 : tf.rotate,
                          scale: shouldReduce ? 1 : isCurrent ? 1 : 0.97,
                          opacity: 1,
                        }
                      : {
                          x: shouldReduce ? 0 : 44,
                          y: shouldReduce ? 0 : 28,
                          rotate: shouldReduce ? 0 : 8,
                          scale: shouldReduce ? 1 : 0.94,
                          opacity: 0,
                        }
                  }
                  transition={shouldReduce ? FADE_QUICK : SPRING_CARD}
                  style={{ zIndex: idx + 1 }}
                  className="absolute inset-0 m-0 rounded-[8px] overflow-hidden bg-[#141418] border border-[#F7F5F0]/14 shadow-[0_24px_60px_rgba(0,0,0,0.68)] pointer-events-none"
                >
                  <img
                    src={PROCESS_IMAGES[idx]}
                    alt={`${step.step} — ${lang === 'ar' ? step.titleAr : step.titleEn}`}
                    className="w-full h-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent"
                  />
                  <figcaption className="absolute bottom-3.5 inset-x-4 flex items-center justify-between text-[11px] font-mono text-[#F7F5F0]">
                    <span className="uppercase tracking-[0.12em]">
                      <span className="text-[#D63A2E]">{step.step}</span> · {shortLabels[idx]}
                    </span>
                  </figcaption>
                </m.figure>
              );
            })}
          </div>
        </div>

        {(onPrevChapter || onNextChapter) && (
          <div className="lg:col-span-2 pt-6 border-t border-[#F7F5F0]/10 flex items-center justify-between gap-4">
            {onPrevChapter ? (
              <button
                type="button"
                onClick={onPrevChapter}
                className="text-[12px] font-mono uppercase tracking-[0.12em] text-[#9E9C96] hover:text-[#F7F5F0] py-2 transition-colors cursor-pointer"
              >
                {lang === 'ar' ? '↑ السابق: عني' : '↑ Prev: About'}
              </button>
            ) : (
              <span />
            )}
            {onNextChapter && (
              <button
                type="button"
                onClick={onNextChapter}
                className="text-[12px] font-mono uppercase tracking-[0.12em] text-[#D63A2E] hover:text-[#F7F5F0] py-2 transition-colors cursor-pointer"
              >
                {lang === 'ar' ? 'التالي: تواصل ↓' : 'Next: Contact ↓'}
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
