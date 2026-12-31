import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { ProjectArtwork } from './ProjectArtwork';
import { SocialIcon } from './TechBrandIcons';
import {
  Language,
  OPEN_SOURCE_REPOS,
  ProjectItem,
} from '../data/portfolioData';
import { LIVE_SITES_DIRECTORY } from '../data/extraSectionsData';

interface ArchiveOverlayProps {
  open: boolean;
  lang: Language;
  projects: ProjectItem[];
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

type ArchiveTab = 'projects' | 'opensource' | 'sites';
type ProjectFilter = 'all' | 'web' | 'mobile' | 'api';

function ArchiveThumb({ project }: { project: ProjectItem }) {
  const [idx, setIdx] = useState(0);
  const candidates = useMemo(
    () => [project.imageUrl, project.mockupUrl].filter((u): u is string => Boolean(u)),
    [project.imageUrl, project.mockupUrl]
  );
  const src = candidates[idx];

  if (!src) {
    return <ProjectArtwork id={project.artworkId} />;
  }

  return (
    <img
      src={src}
      alt={project.title}
      referrerPolicy="no-referrer"
      onError={() => setIdx((prev) => prev + 1)}
      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
    />
  );
}

export function ArchiveOverlay({
  open,
  lang,
  projects,
  onClose,
  onSelectProject,
}: ArchiveOverlayProps) {
  const [activeTab, setActiveTab] = useState<ArchiveTab>('projects');
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchFilter =
        filter === 'all' ||
        (filter === 'web' && (p.platformType === 'web' || p.platformType === 'both')) ||
        (filter === 'mobile' && (p.platformType === 'mobile' || p.platformType === 'both')) ||
        (filter === 'api' &&
          (p.stack.some((s) => /api|laravel|go|zatca|rbac/i.test(s)) ||
            /api|saas|erp|zatca|system/i.test(`${p.title} ${p.summary}`)));
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q));
      return matchFilter && matchQuery;
    });
  }, [projects, filter, query]);

  const filteredSites = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return LIVE_SITES_DIRECTORY;
    return LIVE_SITES_DIRECTORY.filter(
      (s) => s.label.toLowerCase().includes(q) || s.host.toLowerCase().includes(q)
    );
  }, [query]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'ar' ? 'الأرشيف الكامل للمشاريع' : 'Complete project archive'}
      className="fixed inset-0 z-50 bg-[#0A0A0B] text-[#F7F5F0] overflow-y-auto editorial-scroll"
    >
      {/* Sticky Minimal Top Bar */}
      <div className="sticky top-0 z-20 bg-[#0A0A0B]/95 backdrop-blur-md border-b border-[#F7F5F0]/10 safe-sticky-top pb-5 safe-inline">
        <div className="w-full max-w-[1360px] mx-auto flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h2 className="font-display text-2xl sm:text-3xl font-normal text-[#F7F5F0] truncate">
              {lang === 'ar' ? 'الأرشيف الكامل' : 'Project Archive'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'ar' ? 'إغلاق الأرشيف' : 'Close archive'}
            className="w-10 h-10 rounded-full border border-[#F7F5F0]/18 hover:border-[#D63A2E] hover:bg-[#D63A2E] text-[#F7F5F0] flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="w-full max-w-[1360px] mx-auto safe-inline pt-8 pb-[max(3rem,env(safe-area-inset-bottom,0px))]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-6 border-b border-[#F7F5F0]/10">
          {/* Primary Archive Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                {
                  id: 'projects',
                  label: lang === 'ar' ? `المشاريع (${projects.length})` : `Projects (${projects.length})`,
                },
                {
                  id: 'opensource',
                  label:
                    lang === 'ar'
                      ? `مفتوحة المصدر (${OPEN_SOURCE_REPOS.length})`
                      : `Open Source (${OPEN_SOURCE_REPOS.length})`,
                },
                {
                  id: 'sites',
                  label:
                    lang === 'ar'
                      ? `مواقع حية (${LIVE_SITES_DIRECTORY.length})`
                      : `Live Sites (${LIVE_SITES_DIRECTORY.length})`,
                },
              ] as Array<{ id: ArchiveTab; label: string }>
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setQuery('');
                }}
                className={`px-4 py-2 rounded-full text-[12px] font-mono tracking-[0.04em] cursor-pointer transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[#D63A2E] text-[#F7F5F0]'
                    : 'bg-[#121214] text-[#9E9C96] border border-[#F7F5F0]/10 hover:text-[#F7F5F0]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          {activeTab !== 'opensource' && (
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#9E9C96] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  activeTab === 'sites'
                    ? lang === 'ar'
                      ? 'ابحث عن نطاق أو تطبيق...'
                      : 'Search domain or app...'
                    : lang === 'ar'
                    ? 'ابحث عن مشروع أو تقنية...'
                    : 'Search projects or stack...'
                }
                className="w-full rounded-full bg-[#121214] border border-[#F7F5F0]/12 focus:border-[#D63A2E] ps-10 pe-4 py-2 text-[13px] text-[#F7F5F0] placeholder-[#7E7C76] focus:outline-none"
              />
            </div>
          )}
        </div>

        {/* Projects Grid View */}
        {activeTab === 'projects' && (
          <div className="pt-6">
            <div className="flex flex-wrap items-center gap-4 mb-8 text-[12px] font-mono">
              {(
                [
                  { id: 'all', label: lang === 'ar' ? 'الكل' : 'All' },
                  { id: 'web', label: lang === 'ar' ? 'ويب' : 'Web' },
                  { id: 'mobile', label: lang === 'ar' ? 'جوال' : 'Mobile' },
                  { id: 'api', label: lang === 'ar' ? 'API و SaaS' : 'API & SaaS' },
                ] as Array<{ id: ProjectFilter; label: string }>
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`pb-1 border-b cursor-pointer transition-colors whitespace-nowrap ${
                    filter === item.id
                      ? 'text-[#F7F5F0] border-[#D63A2E]'
                      : 'text-[#9E9C96] border-transparent hover:text-[#F7F5F0]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {filteredProjects.length === 0 ? (
              <p className="text-sm text-[#9E9C96] py-16 text-center">
                {lang === 'ar' ? 'لا توجد مشاريع مطابقة لبحثك.' : 'No projects match your search.'}
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10 pb-16">
                {filteredProjects.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="group flex flex-col text-start cursor-pointer bg-transparent border-0 p-0"
                  >
                    <div className="w-full aspect-[16/10] overflow-hidden rounded-[8px] bg-[#141418] border border-[#F7F5F0]/10">
                      <ArchiveThumb project={project} />
                    </div>
                    <div className="pt-3.5 w-full">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-[18px] text-[#F7F5F0] leading-snug group-hover:text-[#D63A2E] transition-colors">
                          {project.title}
                        </h3>
                        <ArrowUpRight className="w-4 h-4 text-[#D63A2E] shrink-0 mt-1" />
                      </div>
                      <p className="text-[12px] text-[#9E9C96] mt-1">
                        <span>{lang === 'ar' ? project.categoryAr : project.category}</span>
                        <span aria-hidden="true"> · </span>
                        <span className="font-mono tabular-nums">{project.year}</span>
                      </p>
                      <p className="text-[13px] text-[#C7C5BF] line-clamp-2 mt-2 leading-relaxed">
                        {project.summary}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Open Source Repos */}
        {activeTab === 'opensource' && (
          <div className="pt-6 pb-16 divide-y divide-[#F7F5F0]/10">
            {OPEN_SOURCE_REPOS.map((repo) => (
              <div
                key={repo.name}
                className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <div className="flex items-baseline gap-3">
                    <h3 className="font-display text-2xl text-[#F7F5F0]">{repo.name}</h3>
                    <span className="font-mono text-[11px] text-[#D63A2E]">{repo.language}</span>
                  </div>
                  <p className="text-[14px] text-[#B8B5AE] mt-1.5 max-w-[680px]">
                    {lang === 'ar' ? repo.descriptionAr : repo.descriptionEn}
                  </p>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  {repo.liveUrl && (
                    <a
                      href={repo.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[12.5px] font-mono text-[#D4D1C8] hover:text-[#D63A2E] transition-colors whitespace-nowrap"
                    >
                      {lang === 'ar' ? 'معاينة' : 'Demo'} ↗
                    </a>
                  )}
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#F7F5F0]/15 hover:border-[#D63A2E] text-[12px] text-[#F7F5F0] transition-colors whitespace-nowrap"
                  >
                    <SocialIcon name="github" className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Live Sites Directory (70+ URLs) */}
        {activeTab === 'sites' && (
          <div className="pt-6 pb-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8">
            {filteredSites.map((site) => (
              <a
                key={site.url}
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 py-3 border-b border-[#F7F5F0]/[0.08] hover:border-[#D63A2E]/60 transition-colors"
              >
                <span className="text-[13.5px] text-[#E7E5DE] group-hover:text-[#F7F5F0] truncate">
                  {site.label}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#9E9C96] group-hover:text-[#D63A2E] shrink-0">
                  <span>{site.category === 'app' ? 'App' : 'Web'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
