import React, { useMemo, useState } from 'react';
import {
  Check,
  Code2,
  Compass,
  Cpu,
  ExternalLink,
  Globe,
  Rocket,
  Search,
  Smartphone,
} from 'lucide-react';
import {
  CAREER_TIMELINE,
  ENGINEERING_PROCESS,
  INFRA_TOOLS,
  LIVE_SITES_DIRECTORY,
  MARQUEE_TERMS,
  TECH_MATRIX_CARDS,
} from '../data/extraSectionsData';
import { Language, UI_COPY } from '../data/portfolioData';
import { ApiShowcaseContent, OpenSourceContent } from './ApiShowcaseContent';

export function MarqueeStrip() {
  return (
    <div
      dir="ltr"
      aria-hidden="true"
      className="overflow-hidden border-y border-white/[0.06] bg-surface/60 py-3.5"
    >
      <div className="animate-marquee-track items-center gap-8 font-mono text-xs text-ink-muted">
        {[...MARQUEE_TERMS, ...MARQUEE_TERMS].map((term, idx) => (
          <span key={`${term}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
            <span>{term}</span>
            <span className="text-lime/60">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function TechStackMatrixSection({ lang }: { lang: Language }) {
  const isAr = lang === 'ar';
  const [selectedLangId, setSelectedLangId] = useState<string>('php');
  const [infraGroup, setInfraGroup] = useState<'data' | 'architecture' | 'devops'>('data');
  const copy = UI_COPY[lang];

  const visibleInfra = INFRA_TOOLS.filter((tool) => tool.group === infraGroup);

  const infraTabs: Array<{ id: 'data' | 'architecture' | 'devops'; label: string }> = [
    { id: 'data', label: isAr ? 'قواعد البيانات والكاش' : 'Data & Caching' },
    { id: 'architecture', label: isAr ? 'المعمارية والأمان' : 'Architecture & Auth' },
    { id: 'devops', label: isAr ? 'الحاويات والنشر' : 'DevOps & CI/CD' },
  ];

  return (
    <section id="skills" className="py-12 sm:py-16 scroll-mt-20 border-t border-white/[0.06]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Heading */}
        <div className="max-w-3xl">
          <div className="flex items-center gap-2.5 mb-2">
            <span className="w-6 h-[2px] bg-lime" aria-hidden="true" />
            <span className="text-xs font-semibold text-lime">
              {isAr ? 'المهارات والبنية المعمارية' : 'Tech Stack & Architecture'}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink">
            {isAr
              ? 'منظومتا PHP/Laravel و Go في صميم الأنظمة الخلفية، متكاملتان مع TypeScript و React.'
              : 'PHP/Laravel and Go at the core of backend architecture, paired with TypeScript and React.'}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-ink-muted leading-relaxed">
            {isAr
              ? 'هندسة معيارية محكمة لعزل المستأجرين، وإدارة الصلاحيات، والعمليات المالية المتوازنة.'
              : 'Modular engineering built for strict tenant isolation, RBAC security, and balanced ledgers.'}
          </p>
        </div>

        {/* 4 Language / Ecosystem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TECH_MATRIX_CARDS.map((card) => {
            const isSelected = selectedLangId === card.id;
            return (
              <div
                key={card.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedLangId(card.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedLangId(card.id);
                  }
                }}
                className={`rounded-2xl border p-5 sm:p-6 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime ${
                  isSelected
                    ? 'bg-surface-elevated border-lime/55'
                    : 'bg-surface border-white/[0.08] hover:border-white/20'
                }`}
              >
                <div className="flex items-start justify-between gap-4 border-b border-white/[0.07] pb-4">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="text-lg font-bold text-ink">{card.name}</h3>
                      {card.isCore && (
                        <span className="text-[11px] font-semibold text-lime">
                          {isAr ? '· تخصص أساسي' : '· Core'}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-ink-muted">
                      {isAr ? card.badgeAr : card.badgeEn}
                    </p>
                  </div>
                  <span
                    dir="ltr"
                    className={`font-mono text-xs font-bold px-2.5 py-1 rounded-md border ${
                      isSelected
                        ? 'border-lime/45 bg-lime/12 text-lime'
                        : 'border-white/10 bg-canvas text-ink-muted'
                    }`}
                  >
                    {card.code}
                  </span>
                </div>

                <p className="mt-4 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                  {isAr ? card.summaryAr : card.summaryEn}
                </p>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {card.frameworks.map((fw) => (
                    <div
                      key={fw.name}
                      className="rounded-lg bg-canvas/80 border border-white/[0.06] px-3 py-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-ink">{fw.name}</span>
                        {fw.isPrimary && (
                          <span className="text-[10px] font-mono text-lime">★</span>
                        )}
                      </div>
                      <p className="mt-1 text-[11px] text-ink-muted leading-snug">
                        {isAr ? fw.tooltipAr : fw.tooltipEn}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Data, Architecture & DevOps Tabs */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg font-bold text-ink">
              {isAr ? 'البنية التحتية وقواعد البيانات والأمان' : 'Infrastructure, Data & Security'}
            </h3>
            <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-surface border border-white/[0.08]">
              {infraTabs.map((tab) => {
                const isActive = infraGroup === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setInfraGroup(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      isActive ? 'bg-lime text-canvas' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {visibleInfra.map((tool) => (
              <div
                key={tool.name}
                className="rounded-xl bg-surface border border-white/[0.08] p-4 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-ink">{tool.name}</span>
                  <span className="text-[11px] font-mono text-lime">
                    {isAr ? tool.categoryAr : tool.categoryEn}
                  </span>
                </div>
                <p className="text-xs text-ink-muted leading-relaxed">
                  {isAr ? tool.tooltipAr : tool.tooltipEn}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Embedded Live API & Integrations Showcase */}
        <div id="api-architecture" className="space-y-5 pt-4 scroll-mt-24">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <span className="w-6 h-[2px] bg-lime" aria-hidden="true" />
              <span className="text-xs font-semibold text-lime">
                {copy.apiSection.kicker}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-ink">
              {copy.apiSection.heading}
            </h3>
            <p className="mt-1.5 text-sm text-ink-muted max-w-2xl">
              {copy.apiSection.subheading}
            </p>
          </div>
          <ApiShowcaseContent lang={lang} />
        </div>
      </div>
    </section>
  );
}

export function ProcessSection({ lang }: { lang: Language }) {
  const isAr = lang === 'ar';

  const renderIcon = (step: string) => {
    switch (step) {
      case '01':
        return <Compass className="w-5 h-5 text-lime" />;
      case '02':
        return <Cpu className="w-5 h-5 text-lime" />;
      case '03':
        return <Code2 className="w-5 h-5 text-lime" />;
      default:
        return <Rocket className="w-5 h-5 text-lime" />;
    }
  };

  return (
    <section id="process" className="py-12 sm:py-16 scroll-mt-20 border-t border-white/[0.06]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <div className="flex items-center gap-2.5 mb-2">
            <span className="w-6 h-[2px] bg-lime" aria-hidden="true" />
            <span className="text-xs font-semibold text-lime">
              {isAr ? 'منهجية العمل' : 'Engineering Process'}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink">
            {isAr
              ? 'من الفكرة والتحليل حتى النشر والمراقبة المستمرة.'
              : 'From discovery and architecture to zero-downtime delivery.'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {ENGINEERING_PROCESS.map((item) => (
            <div
              key={item.step}
              className="rounded-xl bg-surface border border-white/[0.08] p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-lg bg-lime/10 border border-lime/25 flex items-center justify-center">
                    {renderIcon(item.step)}
                  </div>
                  <span className="font-mono text-lg font-extrabold tabular-nums text-lime/70">
                    {item.step}
                  </span>
                </div>

                <h3 className="text-base font-bold text-ink">
                  {isAr ? item.titleAr : item.titleEn}
                </h3>
                <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                  {isAr ? item.descAr : item.descEn}
                </p>
              </div>

              <ul className="space-y-1.5 pt-3 border-t border-white/[0.06]">
                {(isAr ? item.deliverablesAr : item.deliverablesEn).map((del) => (
                  <li key={del} className="flex items-center gap-2 text-xs text-ink-secondary">
                    <Check className="w-3.5 h-3.5 text-lime shrink-0" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TimelineSection({ lang }: { lang: Language }) {
  const isAr = lang === 'ar';

  return (
    <section id="timeline" className="py-12 sm:py-16 scroll-mt-20 border-t border-white/[0.06]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2.5 mb-2">
            <span className="w-6 h-[2px] bg-lime" aria-hidden="true" />
            <span className="text-xs font-semibold text-lime">
              {isAr ? 'الخبرة والمسار المهني' : 'Experience Timeline'}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink">
            {isAr
              ? 'مسيرة تطوير منصات الإنتاج من 2024 حتى اليوم.'
              : 'Shipping production platforms from 2024 to present.'}
          </h2>
        </div>

        <div className="space-y-4">
          {CAREER_TIMELINE.map((entry) => (
            <article
              key={entry.year}
              className="rounded-2xl bg-surface border border-white/[0.08] p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start"
            >
              <div className="lg:col-span-3 space-y-1">
                <div className="font-mono text-2xl sm:text-3xl font-extrabold tabular-nums text-lime">
                  {entry.year}
                </div>
                <div className="text-xs text-ink-muted">
                  {isAr ? entry.periodAr : entry.periodEn}
                </div>
              </div>

              <div className="lg:col-span-9 space-y-3">
                <h3 className="text-lg font-bold text-ink">
                  {isAr ? entry.titleAr : entry.titleEn}
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {isAr ? entry.descAr : entry.descEn}
                </p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs pt-1">
                  <span className="text-lime font-semibold">
                    {entry.projects.join(' · ')}
                  </span>
                  <span className="text-white/25" aria-hidden="true">
                    |
                  </span>
                  <span dir="ltr" className="font-mono text-ink-muted">
                    {entry.tech.join(' · ')}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Dedicated Open Source Showcase */}
        <div id="opensource" className="space-y-5 pt-4 scroll-mt-24">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <span className="w-6 h-[2px] bg-lime" aria-hidden="true" />
              <span className="text-xs font-semibold text-lime">GitHub</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-ink">
              {UI_COPY[lang].apiSection.openSourceHeading}
            </h3>
          </div>
          <OpenSourceContent lang={lang} />
        </div>
      </div>
    </section>
  );
}

export function LiveSitesSection({ lang }: { lang: Language }) {
  const isAr = lang === 'ar';
  const [filter, setFilter] = useState<'all' | 'web' | 'app'>('all');
  const [query, setQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const webCount = LIVE_SITES_DIRECTORY.filter((s) => s.category === 'web').length;
  const appCount = LIVE_SITES_DIRECTORY.filter((s) => s.category === 'app').length;

  const filteredSites = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LIVE_SITES_DIRECTORY.filter((site) => {
      if (filter !== 'all' && site.category !== filter) return false;
      if (q && !site.label.toLowerCase().includes(q) && !site.host.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [filter, query]);

  const visibleSites =
    showAll || query.trim() || filter !== 'all' ? filteredSites : filteredSites.slice(0, 18);

  return (
    <section id="sites" className="py-12 sm:py-16 scroll-mt-20 border-t border-white/[0.06]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-6 h-[2px] bg-lime" aria-hidden="true" />
              <span className="text-xs font-semibold text-lime">
                {isAr ? 'دليل المواقع والتطبيقات الحية' : 'Live Production Directory'}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink">
              {isAr
                ? `${LIVE_SITES_DIRECTORY.length} موقعاً وتطبيقاً منشوراً في بيئة الإنتاج`
                : `${LIVE_SITES_DIRECTORY.length} Live Websites & Mobile Apps`}
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="flex items-center gap-1 p-1 rounded-xl bg-surface border border-white/[0.08] w-fit">
              {[
                { id: 'all' as const, label: isAr ? 'الكل' : 'All', count: LIVE_SITES_DIRECTORY.length },
                { id: 'web' as const, label: isAr ? 'ويب' : 'Web', count: webCount },
                { id: 'app' as const, label: isAr ? 'تطبيقات' : 'Apps', count: appCount },
              ].map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      isActive ? 'bg-lime text-canvas' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {tab.label} ({tab.count})
                  </button>
                );
              })}
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-ink-muted absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isAr ? 'ابحث باسم النطاق أو التطبيق...' : 'Filter domains or apps...'}
                className="w-full sm:w-56 rounded-lg bg-surface border border-white/[0.08] focus:border-lime ps-9 pe-3 py-2 text-xs sm:text-sm text-white placeholder-ink-subtle focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-2.5">
          {visibleSites.map((site) => (
            <a
              key={site.url}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-2 rounded-lg bg-surface border border-white/[0.07] hover:border-lime/45 px-3 py-2.5 transition-colors"
            >
              <div className="flex items-center gap-2 min-w-0">
                {site.category === 'app' ? (
                  <Smartphone className="w-3.5 h-3.5 text-lime shrink-0" />
                ) : (
                  <Globe className="w-3.5 h-3.5 text-ink-muted group-hover:text-lime shrink-0" />
                )}
                <span className="text-xs font-medium text-ink-secondary group-hover:text-white truncate">
                  {site.label}
                </span>
              </div>
              <ExternalLink className="w-3 h-3 text-ink-subtle group-hover:text-lime shrink-0" />
            </a>
          ))}
        </div>

        {!query.trim() && filter === 'all' && filteredSites.length > 18 && (
          <div className="flex justify-center pt-1">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="px-5 py-2.5 rounded-lg bg-surface hover:bg-surface-elevated border border-white/15 hover:border-lime/45 text-xs font-semibold text-ink transition-colors cursor-pointer"
            >
              {showAll
                ? isAr
                  ? 'عرض أقل'
                  : 'Show fewer sites'
                : isAr
                  ? `عرض كل المواقع (${filteredSites.length})`
                  : `Show all ${filteredSites.length} live sites`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
