import React, { useState } from 'react';
import {
  Code2,
  Rocket,
  Coffee,
  Database,
  Monitor,
  Link2,
  CloudUpload,
} from 'lucide-react';
import { Language, SERVICES, STATS, UI_COPY } from '../data/portfolioData';

interface AboutAndServicesSectionProps {
  lang: Language;
  onOpenAboutModal: () => void;
}

export function AboutAndServicesSection({
  lang,
  onOpenAboutModal,
}: AboutAndServicesSectionProps) {
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);
  const copy = UI_COPY[lang];

  const renderStatIcon = (id: 'experience' | 'projects' | 'passion') => {
    switch (id) {
      case 'experience':
        return <Code2 className="w-6 h-6 text-lime" />;
      case 'projects':
        return <Rocket className="w-6 h-6 text-lime" />;
      case 'passion':
        return <Coffee className="w-6 h-6 text-lime" />;
    }
  };

  const renderServiceIcon = (id: 'backend' | 'fullstack' | 'api' | 'deployment') => {
    switch (id) {
      case 'backend':
        return <Database className="w-5 h-5 text-lime" />;
      case 'fullstack':
        return <Monitor className="w-5 h-5 text-lime" />;
      case 'api':
        return <Link2 className="w-5 h-5 text-lime" />;
      case 'deployment':
        return <CloudUpload className="w-5 h-5 text-lime" />;
    }
  };

  const activeService = SERVICES.find((s) => s.id === activeServiceId);

  return (
    <section id="about" className="py-6 sm:py-8 scroll-mt-20">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-7 items-center">
          {/* Left Column: About Me */}
          <div className="lg:col-span-4 space-y-3.5">
            <h2 className="text-2xl font-extrabold tracking-tight text-ink">
              {copy.about.heading}
            </h2>

            <p className="text-sm text-ink-muted leading-relaxed">
              {copy.about.bio}
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={onOpenAboutModal}
                className="inline-flex items-center px-4 py-2.5 rounded-full bg-surface hover:bg-surface-elevated border border-white/15 hover:border-lime/45 text-xs sm:text-sm font-semibold text-ink transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
              >
                {copy.about.cta}
              </button>
            </div>
          </div>

          {/* Center Column: Decorative Divider + 3 Stat Cards */}
          <div className="lg:col-span-4 flex items-center gap-4">
            <div className="hidden xl:flex flex-col items-end justify-between h-[154px] pr-1 shrink-0" aria-hidden="true">
              <div className="w-px h-28 bg-gradient-to-b from-lime/70 via-lime/25 to-transparent rotate-[12deg]" />
              <div className="w-6 h-6 dot-matrix-pattern opacity-70" />
            </div>

            <div className="grid grid-cols-3 gap-3 w-full">
              {STATS.map((stat) => (
                <div
                  key={stat.id}
                  className="bg-surface border border-white/[0.08] rounded-xl px-3 py-4 sm:py-5 flex flex-col justify-between min-h-[138px] hover:border-white/20 transition-colors"
                >
                  <div className="mb-3">{renderStatIcon(stat.id)}</div>
                  <div>
                    <div className="text-2xl sm:text-[28px] font-extrabold tabular-nums tracking-tight text-white leading-none mb-1.5">
                      {stat.value}
                    </div>
                    <div className="text-[11px] sm:text-xs text-ink-muted leading-snug">
                      {lang === 'ar' ? stat.labelAr : stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: What I Do */}
          <div className="lg:col-span-4 space-y-3.5">
            <h2 className="text-2xl font-extrabold tracking-tight text-ink">
              {copy.services.heading}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SERVICES.map((service) => {
                const isSelected = activeServiceId === service.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setActiveServiceId(isSelected ? null : service.id)}
                    aria-expanded={isSelected}
                    className={`text-start bg-surface border rounded-xl p-3.5 flex items-center gap-3 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime ${
                      isSelected
                        ? 'border-lime/55 bg-surface-elevated'
                        : 'border-white/[0.08] hover:border-white/20'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-lg bg-lime/10 border border-lime/20 flex items-center justify-center shrink-0">
                      {renderServiceIcon(service.id)}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-[13px] font-bold text-ink truncate">
                        {lang === 'ar' ? service.titleAr : service.title}
                      </div>
                      <div className="text-[11px] text-ink-muted truncate">
                        {lang === 'ar' ? service.subtitleAr : service.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {activeService && (
              <p className="text-xs text-ink-secondary bg-surface border border-lime/25 rounded-lg px-3.5 py-2.5 leading-relaxed">
                <strong className="text-lime">
                  {lang === 'ar' ? activeService.titleAr : activeService.title}:{' '}
                </strong>
                {lang === 'ar' ? activeService.detailsAr : activeService.details}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
