import React, { useState } from 'react';
import { Language, PROFILE } from '../data/portfolioData';
import { CAREER_TIMELINE } from '../data/extraSectionsData';

interface AboutSlideProps {
  lang: Language;
  onOpenContact: () => void;
  onOpenArchive: () => void;
  onOpenCv: () => void;
  onPrevChapter?: () => void;
  onNextChapter?: () => void;
}

export function AboutSlide({
  lang,
  onOpenContact,
  onOpenArchive,
  onOpenCv,
  onPrevChapter,
  onNextChapter,
}: AboutSlideProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [activeYear, setActiveYear] = useState(CAREER_TIMELINE[0].year);

  const stats =
    lang === 'ar'
      ? [
          { value: '5+', label: 'سنوات خبرة عملية' },
          { value: '25+', label: 'منصة ونظام إنتاجي' },
          { value: '70+', label: 'موقع وتطبيق حي' },
        ]
      : [
          { value: '5+', label: 'Years Experience' },
          { value: '25+', label: 'Production Platforms' },
          { value: '70+', label: 'Live Sites & Apps' },
        ];

  return (
    <section
      aria-label={lang === 'ar' ? 'نبذة عن المهندس' : 'About Abdalrhman AbdoAlhade'}
      className="w-full min-h-[100svh] bg-[#F4F0E8] text-[#141416] flex items-center safe-top-roomy safe-bottom-bar-offset safe-inline lg:py-28"
    >
      <div className="w-full max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] gap-12 lg:gap-20 items-center editorial-reveal">
        {/* Left Bio + Stats + Timeline */}
        <div className="flex flex-col items-start min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5B5954] mb-4">
            <span className="text-[#D63A2E]">03</span> — {lang === 'ar' ? 'المهندس' : 'The Engineer'}
          </p>

          <h2 className="font-display font-normal text-[clamp(2.3rem,4.5vw,4rem)] leading-[1.04] tracking-[-0.03em] text-[#141416] text-balance mb-6">
            {lang === 'ar' ? (
              <>
                أصمّم أنظمة برمجية{' '}
                <em className="italic text-[#D63A2E] font-normal">تدوم طويلاً.</em>
              </>
            ) : (
              <>
                I engineer systems built{' '}
                <em className="italic text-[#D63A2E] font-normal">to last.</em>
              </>
            )}
          </h2>

          <p className="text-[15.5px] sm:text-[17px] leading-[1.7] text-[#2E2E32] max-w-[560px] mb-8">
            {lang === 'ar'
              ? 'أنا عبدالرحمن عبدالهادي، مهندس برمجيات أول متخصص في Laravel و Go و React و TypeScript. أعمل مع الشركات ورواد الأعمال على تحويل المتطلبات المعقدة إلى منصات SaaS متعددة المستأجرين، أنظمة فوترة إلكترونية ZATCA، وواجهات API تخدم آلاف المستخدمين باستقرار عالٍ.'
              : "I'm Abdalrhman AbdoAlhade, a Senior Full-Stack Engineer specializing in Laravel, Go, React, and TypeScript. I partner with founders and teams to turn complex operations into multi-tenant SaaS systems, ZATCA Phase 2 e-invoicing engines, and reliable APIs."}
          </p>

          {/* Hairline-divided 3-column Stats */}
          <div className="w-full max-w-[560px] grid grid-cols-3 gap-4 sm:gap-8 pt-5 pb-6 border-t border-[#141416]/12">
            {stats.map((item) => (
              <div key={item.label} className="flex flex-col">
                <span className="font-display text-3xl sm:text-4xl font-medium text-[#141416] tabular-nums leading-none">
                  {item.value}
                </span>
                <span className="text-[12px] text-[#5B5954] mt-2 leading-snug">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* Interactive Career Timeline Rows */}
          <div className="w-full max-w-[560px] border-t border-[#141416]/12">
            {CAREER_TIMELINE.map((entry) => {
              const isOpen = activeYear === entry.year;
              return (
                <button
                  key={entry.year}
                  type="button"
                  onClick={() => setActiveYear(entry.year)}
                  className="w-full text-start py-3.5 border-b border-[#141416]/12 cursor-pointer transition-colors"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-3.5 min-w-0">
                      <span
                        className={`font-mono text-xs tabular-nums shrink-0 ${
                          isOpen ? 'text-[#D63A2E] font-medium' : 'text-[#5B5954]'
                        }`}
                      >
                        {entry.year}
                      </span>
                      <span className="font-display text-[16px] sm:text-[17px] text-[#141416] truncate">
                        {lang === 'ar' ? entry.titleAr : entry.titleEn}
                      </span>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`text-sm shrink-0 transition-transform duration-200 text-[#5B5954] ${
                        isOpen ? 'rotate-45 text-[#D63A2E]' : ''
                      }`}
                    >
                      +
                    </span>
                  </div>
                  <div className="roles-reveal" data-open={isOpen}>
                    <div>
                      <p className="pt-2.5 ps-11 text-[13.5px] leading-[1.6] text-[#3F3E3B]">
                        {lang === 'ar' ? entry.descAr : entry.descEn}
                      </p>
                      <p className="pt-1.5 ps-11 text-[11.5px] font-mono text-[#5B5954]">
                        {entry.projects.join(' · ')}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-5 sm:gap-6">
            <button
              type="button"
              onClick={onOpenContact}
              className="px-6 py-3 rounded-full bg-[#141416] hover:bg-[#D63A2E] text-[#FAF7F2] text-[12px] font-medium uppercase tracking-[0.08em] transition-colors cursor-pointer whitespace-nowrap"
            >
              {lang === 'ar' ? 'ابدأ محادثة' : 'Get in touch'}
            </button>
            <button
              type="button"
              onClick={onOpenCv}
              className="px-5 py-3 rounded-full border border-[#141416]/22 hover:border-[#D63A2E] hover:text-[#D63A2E] text-[#141416] text-[12px] font-medium uppercase tracking-[0.08em] transition-colors cursor-pointer whitespace-nowrap"
            >
              {lang === 'ar' ? 'السيرة الذاتية / PDF' : 'View / Print CV'}
            </button>
            <button
              type="button"
              onClick={onOpenArchive}
              className="text-[13px] text-[#5B5954] hover:text-[#141416] border-b border-[#141416]/25 hover:border-[#D63A2E] pb-0.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              {lang === 'ar' ? 'المواقع الحية (+70)' : 'Live sites (70+)'}
            </button>
          </div>
        </div>

        {/* Right Editorial Portrait with Subtle Compass Mark */}
        <div className="relative flex items-center justify-center lg:justify-end order-first lg:order-last">
          <div className="relative w-full max-w-[360px] sm:max-w-[400px]">
            {/* Subtle rotating editorial arc */}
            <svg
              aria-hidden="true"
              viewBox="0 0 200 200"
              className="compass-spin pointer-events-none hidden sm:block absolute -top-10 -right-10 w-36 h-36 text-[#D63A2E]/25"
            >
              <circle
                cx="100"
                cy="100"
                r="88"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.8"
                strokeDasharray="4 8"
              />
              <line x1="100" y1="6" x2="100" y2="20" stroke="currentColor" strokeWidth="1" />
              <line x1="100" y1="180" x2="100" y2="194" stroke="currentColor" strokeWidth="1" />
            </svg>

            <div className="relative w-full aspect-[4/5] rounded-[12px] overflow-hidden bg-[#1A1A1D] shadow-[0_30px_70px_rgba(20,20,22,0.18)] border border-[#141416]/10">
              {!imgFailed ? (
                <img
                  src={PROFILE.avatar}
                  alt={lang === 'ar' ? PROFILE.nameAr : PROFILE.name}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover grayscale contrast-[1.06] hover:grayscale-0 transition-all duration-700"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#1C1C20] to-[#0A0A0B] text-[#F7F5F0]">
                  <span className="font-display text-6xl font-medium tracking-tight text-[#F7F5F0]">
                    AA
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#D63A2E] mt-3">
                    Full-Stack Engineer
                  </span>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/65 to-transparent"
              />
              <div className="absolute bottom-4 inset-x-5 flex items-end justify-between text-[#F7F5F0]">
                <div>
                  <p className="font-display text-base leading-tight">
                    {lang === 'ar' ? PROFILE.nameAr : PROFILE.name}
                  </p>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#D4D1C8] mt-0.5">
                    {lang === 'ar' ? 'الإسماعيلية، مصر' : 'Ismailia, Egypt'}
                  </p>
                </div>
                <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#D63A2E]">
                  2026
                </span>
              </div>
            </div>
          </div>
        </div>

        {(onPrevChapter || onNextChapter) && (
          <div className="lg:col-span-2 pt-6 border-t border-[#141416]/12 flex items-center justify-between gap-4">
            {onPrevChapter ? (
              <button
                type="button"
                onClick={onPrevChapter}
                className="text-[12px] font-mono uppercase tracking-[0.12em] text-[#5B5954] hover:text-[#141416] py-2 transition-colors cursor-pointer"
              >
                {lang === 'ar' ? '↑ السابق: المهارات' : '↑ Prev: Craft'}
              </button>
            ) : (
              <span />
            )}
            {onNextChapter && (
              <button
                type="button"
                onClick={onNextChapter}
                className="text-[12px] font-mono uppercase tracking-[0.12em] text-[#D63A2E] hover:text-[#141416] py-2 transition-colors cursor-pointer"
              >
                {lang === 'ar' ? 'التالي: المنهجية ↓' : 'Next: Process ↓'}
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
