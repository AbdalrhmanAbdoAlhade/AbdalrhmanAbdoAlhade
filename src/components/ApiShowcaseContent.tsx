import React, { useState } from 'react';
import { Check, Copy, ExternalLink, GitBranch, Server } from 'lucide-react';
import {
  API_SHOWCASE_TABS,
  Language,
  OPEN_SOURCE_REPOS,
  PRODUCTION_INTEGRATIONS,
  UI_COPY,
} from '../data/portfolioData';

export function ApiShowcaseContent({ lang }: { lang: Language }) {
  const [activeTabId, setActiveTabId] = useState(API_SHOWCASE_TABS[0].id);
  const [copiedCode, setCopiedCode] = useState(false);
  const copy = UI_COPY[lang];
  const activeTab = API_SHOWCASE_TABS.find((t) => t.id === activeTabId) ?? API_SHOWCASE_TABS[0];

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(activeTab.code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-5 flex flex-col gap-3">
          {API_SHOWCASE_TABS.map((tab) => {
            const isSelected = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTabId(tab.id)}
                className={`text-start rounded-xl p-4 border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime ${
                  isSelected
                    ? 'bg-surface-elevated border-lime/50'
                    : 'bg-surface border-white/[0.08] hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-semibold text-lime">{tab.tag}</span>
                  <span className="font-mono text-[11px] text-ink-muted">
                    {tab.language}
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-ink mb-1.5">
                  {lang === 'ar' ? tab.titleAr : tab.titleEn}
                </h3>
                <p className="text-xs text-ink-muted leading-relaxed">
                  {lang === 'ar' ? tab.descAr : tab.descEn}
                </p>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7 rounded-xl bg-[#0C0F13] border border-white/[0.08] overflow-hidden flex flex-col">
          <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/[0.08] bg-surface">
            <div className="flex items-center gap-2 text-xs text-ink-secondary min-w-0">
              <Server className="w-3.5 h-3.5 text-lime shrink-0" />
              <span className="font-mono truncate">api.zh-innovation.tech</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-ink-muted">{activeTab.language}</span>
            </div>
            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium text-ink-secondary hover:text-lime hover:bg-white/[0.05] transition-colors cursor-pointer"
            >
              {copiedCode ? <Check className="w-3.5 h-3.5 text-lime" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedCode ? (lang === 'ar' ? 'تم النسخ' : 'Copied') : (lang === 'ar' ? 'نسخ' : 'Copy')}</span>
            </button>
          </div>

          <pre
            dir="ltr"
            className="p-4 sm:p-5 text-xs sm:text-[13px] leading-relaxed font-mono text-ink-secondary overflow-x-auto flex-1"
          >
            <code>{activeTab.code}</code>
          </pre>
        </div>
      </div>

      <div className="rounded-xl bg-surface border border-white/[0.08] p-4 sm:p-5">
        <h3 className="text-xs font-semibold text-lime mb-3">
          {copy.apiSection.integrationsHeading}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {PRODUCTION_INTEGRATIONS.map((item) => (
            <div
              key={item.nameEn}
              className="flex items-center justify-between gap-3 rounded-lg bg-canvas border border-white/[0.06] px-3.5 py-2.5"
            >
              <span className="text-xs sm:text-sm font-medium text-ink truncate">
                {lang === 'ar' ? item.nameAr : item.nameEn}
              </span>
              <span className="text-[11px] font-mono text-ink-muted shrink-0">
                {lang === 'ar' ? item.categoryAr : item.categoryEn}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function OpenSourceContent({ lang }: { lang: Language }) {
  const copy = UI_COPY[lang];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {OPEN_SOURCE_REPOS.map((repo) => (
        <article
          key={repo.name}
          className="rounded-xl bg-surface border border-white/[0.08] hover:border-lime/45 p-4 flex flex-col justify-between gap-4 transition-colors"
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <GitBranch className="w-4 h-4 text-lime shrink-0" />
                <h3 className="text-sm sm:text-base font-bold text-ink truncate">
                  {repo.name}
                </h3>
              </div>
              <span className="text-xs font-mono text-ink-muted shrink-0">{repo.language}</span>
            </div>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              {lang === 'ar' ? repo.descriptionAr : repo.descriptionEn}
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 pt-3 border-t border-white/[0.06]">
            <a
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink hover:text-lime transition-colors"
            >
              <span>{copy.apiSection.viewRepo}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            {repo.liveUrl && (
              <a
                href={repo.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-lime hover:underline"
              >
                <span>{copy.apiSection.viewLive}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
