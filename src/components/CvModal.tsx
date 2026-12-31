import React, { useEffect, useState } from 'react';
import { Check, Link2, Printer, X } from 'lucide-react';
import {
  Language,
  OPEN_SOURCE_REPOS,
  PROFILE,
  ProjectItem,
} from '../data/portfolioData';
import { CAREER_TIMELINE, TECH_MATRIX_CARDS } from '../data/extraSectionsData';
import { hapticLight, hapticSuccess, hapticWarning } from '../lib/haptics';

interface CvModalProps {
  open: boolean;
  lang: Language;
  projects: ProjectItem[];
  onClose: () => void;
}

export function CvModal({ open, lang, projects, onClose }: CvModalProps) {
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (!open) return;
    document.body.classList.add('cv-printing');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('cv-printing');
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handlePrint = () => {
    hapticLight();
    window.print();
  };

  const handleCopyProfile = async () => {
    try {
      const shareUrl = `${window.location.origin}${window.location.pathname}#cv`;
      await navigator.clipboard.writeText(shareUrl);
      hapticSuccess();
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      hapticWarning();
    }
  };

  const featuredPlatforms = projects.filter((p) => p.isFeatured).slice(0, 6);

  return (
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center safe-modal-frame bg-black/84 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
    >
      <div
        id="cv-printable-sheet"
        className="w-full max-w-[840px] max-h-[calc(100dvh-1.5rem-env(safe-area-inset-top,0px)-env(safe-area-inset-bottom,0px))] overflow-y-auto editorial-scroll rounded-2xl bg-[#FAF7F2] text-[#141416] border border-[#141416]/12 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Screen-only action toolbar */}
        <div className="no-print sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 px-6 sm:px-9 py-4 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#141416]/10">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5B5954]">
            {lang === 'ar' ? 'ملخص السيرة الذاتية' : 'Printable CV Summary'}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyProfile}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#141416]/18 hover:border-[#D63A2E] text-[12px] font-medium text-[#141416] transition-colors cursor-pointer"
            >
              {copiedLink ? (
                <Check className="w-3.5 h-3.5 text-[#15803D]" />
              ) : (
                <Link2 className="w-3.5 h-3.5" />
              )}
              <span>
                {copiedLink
                  ? lang === 'ar'
                    ? 'تم النسخ'
                    : 'Copied'
                  : lang === 'ar'
                  ? 'نسخ رابط السيرة'
                  : 'Copy CV Link'}
              </span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#141416] hover:bg-[#D63A2E] text-[#FAF7F2] text-[12px] font-medium transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'طباعة / حفظ PDF' : 'Print / Save PDF'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
              className="w-9 h-9 rounded-full border border-[#141416]/16 hover:bg-[#141416] hover:text-[#FAF7F2] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Crisp A4 Resume Content */}
        <article className="px-6 sm:px-10 py-8 sm:py-10 space-y-7">
          {/* Header */}
          <header className="pb-6 border-b-2 border-[#141416] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2
                id="cv-modal-title"
                className="font-display text-3xl sm:text-4xl font-semibold text-[#141416] leading-tight"
              >
                {lang === 'ar' ? PROFILE.nameAr : PROFILE.name}
              </h2>
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#D63A2E] mt-1.5">
                {lang === 'ar'
                  ? 'مهندس برمجيات أول Full-Stack · الإسماعيلية، مصر'
                  : 'Senior Full-Stack Engineer · Ismailia, Egypt'}
              </p>
            </div>

            <div className="text-[12.5px] text-[#3F3E3B] space-y-0.5 sm:text-end font-mono">
              <p>{PROFILE.email}</p>
              <p dir="ltr">{PROFILE.whatsappNumber}</p>
              <p className="text-[#5B5954]">github.com/AbdalrhmanAbdoAlhade</p>
            </div>
          </header>

          {/* Summary */}
          <section>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D63A2E] mb-2">
              {lang === 'ar' ? 'الملخص المهني' : 'Executive Summary'}
            </h3>
            <p className="text-[14px] leading-[1.7] text-[#2E2E32]">
              {lang === 'ar'
                ? 'مهندس برمجيات أول بخبرة تتجاوز 5 سنوات في تصميم وبناء الأنظمة الخلفية وتطبيقات الويب متعددة المستأجرين (Multi-Tenant SaaS) باستخدام Laravel و Go و React و TypeScript. متخصص في الفوترة الإلكترونية ZATCA المرحلة الثانية، المحاسبة بالقيد المزدوج، بوابات الدفع، وواجهات API الإنتاجية عالية الاعتمادية.'
                : 'Senior Full-Stack Engineer with 5+ years of experience shipping multi-tenant SaaS platforms, ERP backends, and scalable REST APIs in Laravel, Go, React, and TypeScript. Specialized in ZATCA Phase 2 e-invoicing, double-entry ledger logic, payment gateways, and production Docker deployments across 25+ live platforms.'}
            </p>
          </section>

          {/* Core Technical Stack */}
          <section className="pt-5 border-t border-[#141416]/12">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D63A2E] mb-3">
              {lang === 'ar' ? 'المهارات والتقنيات الأساسية' : 'Core Technical Stack'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-[13.5px]">
              {TECH_MATRIX_CARDS.map((card) => (
                <div key={card.id} className="flex flex-wrap items-baseline gap-1.5">
                  <strong className="font-semibold text-[#141416]">{card.name}:</strong>
                  <span className="text-[#3F3E3B]">
                    {card.frameworks.map((f) => f.name).join(', ')}
                  </span>
                </div>
              ))}
              <div className="sm:col-span-2 flex flex-wrap items-baseline gap-1.5 pt-1">
                <strong className="font-semibold text-[#141416]">
                  {lang === 'ar' ? 'البنية والتكاملات:' : 'Infrastructure & Integrations:'}
                </strong>
                <span className="text-[#3F3E3B]">
                  PostgreSQL, MySQL, Redis, Docker, CI/CD, ZATCA Phase 2, EdfaPay / Mada, Aramex / SMSA, Firebase FCM
                </span>
              </div>
            </div>
          </section>

          {/* Experience Timeline */}
          <section className="pt-5 border-t border-[#141416]/12">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D63A2E] mb-3.5">
              {lang === 'ar' ? 'الخبرات والمسار المهني' : 'Experience Highlights'}
            </h3>
            <div className="space-y-4">
              {CAREER_TIMELINE.map((entry) => (
                <div key={entry.year} className="grid grid-cols-1 sm:grid-cols-[72px_1fr] gap-1 sm:gap-4">
                  <span className="font-mono text-[12px] font-semibold text-[#141416] tabular-nums">
                    {entry.year}
                  </span>
                  <div>
                    <h4 className="font-display text-[17px] font-medium text-[#141416] leading-snug">
                      {lang === 'ar' ? entry.titleAr : entry.titleEn}
                    </h4>
                    <p className="text-[13px] text-[#3F3E3B] leading-relaxed mt-1">
                      {lang === 'ar' ? entry.descAr : entry.descEn}
                    </p>
                    <p className="font-mono text-[11px] text-[#5B5954] mt-1">
                      {entry.tech.join(' · ')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Selected Platforms & Open Source */}
          <section className="pt-5 border-t border-[#141416]/12 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D63A2E] mb-2.5">
                {lang === 'ar' ? 'أبرز المنصات الإنتاجية' : 'Selected Production Platforms'}
              </h3>
              <ul className="space-y-1.5 text-[13px] text-[#2E2E32]">
                {featuredPlatforms.map((proj) => (
                  <li key={proj.id} className="flex items-baseline justify-between gap-2">
                    <span className="truncate font-medium">{proj.title}</span>
                    <span className="font-mono text-[11px] text-[#5B5954] tabular-nums shrink-0">
                      {proj.year}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D63A2E] mb-2.5">
                {lang === 'ar' ? 'مشاريع مفتوحة المصدر' : 'Open Source'}
              </h3>
              <ul className="space-y-1.5 text-[13px] text-[#2E2E32]">
                {OPEN_SOURCE_REPOS.slice(0, 5).map((repo) => (
                  <li key={repo.name} className="flex items-baseline justify-between gap-2">
                    <span className="font-medium">{repo.name}</span>
                    <span className="font-mono text-[11px] text-[#5B5954] shrink-0">
                      {repo.language}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
