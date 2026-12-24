import React, { useMemo, useState } from 'react';
import { ArrowRight, ArrowLeft, Search, X } from 'lucide-react';
import { ProjectArtwork } from './ProjectArtwork';
import { ApiShowcaseContent, OpenSourceContent } from './ApiShowcaseContent';
import {
  Language,
  OPEN_SOURCE_REPOS,
  ProjectCategoryFilter,
  ProjectItem,
  UI_COPY,
} from '../data/portfolioData';

interface ProjectsSectionProps {
  lang: Language;
  projects: ProjectItem[];
  selectedStack: string | null;
  onClearStack: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectThumbnail({ project }: { project: ProjectItem }) {
  const candidates = [project.imageUrl, project.mockupUrl].filter((u): u is string => Boolean(u));
  const [idx, setIdx] = useState(0);
  const src = candidates[idx];

  if (!src) {
    return <ProjectArtwork id={project.artworkId} />;
  }

  return (
    <img
      src={src}
      alt={project.title}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setIdx((prev) => prev + 1)}
      className="w-full h-full object-cover"
    />
  );
}

export function ProjectsSection({
  lang,
  projects,
  selectedStack,
  onClearStack,
  onSelectProject,
}: ProjectsSectionProps) {
  const [expanded, setExpanded] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ProjectCategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'alpha'>('newest');

  const copy = UI_COPY[lang];
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const counts = useMemo(() => {
    const webCount = projects.filter(
      (p) => p.platformType === 'web' || p.platformType === 'both'
    ).length;
    const mobileCount = projects.filter(
      (p) => p.platformType === 'mobile' || p.platformType === 'both'
    ).length;
    return {
      all: projects.length,
      web: webCount,
      mobile: mobileCount,
      api: 3,
      opensource: OPEN_SOURCE_REPOS.length,
    };
  }, [projects]);

  const filteredProjects = useMemo(() => {
    let list = projects;

    if (activeCategory === 'web') {
      list = list.filter((p) => p.platformType === 'web' || p.platformType === 'both');
    } else if (activeCategory === 'mobile') {
      list = list.filter((p) => p.platformType === 'mobile' || p.platformType === 'both');
    }

    if (selectedStack) {
      const target = selectedStack.toLowerCase();
      list = list.filter(
        (p) =>
          p.stack.some((s) => s.toLowerCase().includes(target)) ||
          p.fullDescription.toLowerCase().includes(target)
      );
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q) ||
          p.stack.some((s) => s.toLowerCase().includes(q))
      );
    }

    const sorted = [...list];
    if (sortBy === 'oldest') {
      sorted.sort((a, b) => Number(a.year) - Number(b.year) || a.numericId - b.numericId);
    } else if (sortBy === 'alpha') {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    }
    return sorted;
  }, [projects, activeCategory, selectedStack, searchQuery, sortBy]);

  const isExpandedView = expanded || Boolean(selectedStack) || Boolean(searchQuery.trim());
  const visibleProjects = isExpandedView ? filteredProjects : filteredProjects.slice(0, 6);

  const tabs: Array<{ id: ProjectCategoryFilter; label: string; count: number }> = [
    { id: 'all', label: copy.projects.tabs.all, count: counts.all },
    { id: 'web', label: copy.projects.tabs.web, count: counts.web },
    { id: 'mobile', label: copy.projects.tabs.mobile, count: counts.mobile },
    { id: 'api', label: copy.projects.tabs.api, count: counts.api },
    { id: 'opensource', label: copy.projects.tabs.opensource, count: counts.opensource },
  ];

  const isSpecialTab = activeCategory === 'api' || activeCategory === 'opensource';

  return (
    <section id="work" className="py-6 sm:py-8 scroll-mt-20">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <span className="w-6 h-[2px] bg-lime" aria-hidden="true" />
              <span className="text-xs font-semibold text-lime tracking-wide">
                {copy.projects.kicker}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink">
              {copy.projects.heading}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            {selectedStack && (
              <button
                type="button"
                onClick={onClearStack}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-lime transition-colors cursor-pointer"
              >
                <span>
                  {copy.projects.filterByStack}: <strong className="text-lime">{selectedStack}</strong>
                </span>
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {!isSpecialTab && (
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="text-xs sm:text-sm font-medium text-ink-secondary hover:text-lime transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime rounded"
              >
                {expanded
                  ? copy.projects.showFeatured
                  : `${copy.projects.viewAll} (${filteredProjects.length})`}
              </button>
            )}
          </div>
        </div>

        {/* Category Tabs & Search/Sort */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-5">
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-surface border border-white/[0.08] w-fit">
            {tabs.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime ${
                    isActive
                      ? 'bg-lime text-canvas'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className={`ms-1.5 font-mono tabular-nums ${isActive ? 'opacity-80' : 'opacity-60'}`}>
                    ({tab.count})
                  </span>
                </button>
              );
            })}
          </div>

          {expanded && !isSpecialTab && (
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <div className="relative">
                <Search className="w-4 h-4 text-ink-muted absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={copy.projects.searchPlaceholder}
                  className="w-full sm:w-64 rounded-lg bg-surface border border-white/[0.08] focus:border-lime ps-9 pe-3 py-2 text-xs sm:text-sm text-white placeholder-ink-subtle focus:outline-none"
                />
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'newest' | 'oldest' | 'alpha')}
                aria-label="Sort projects"
                className="rounded-lg bg-surface border border-white/[0.08] focus:border-lime px-3 py-2 text-xs sm:text-sm text-ink-secondary focus:outline-none"
              >
                <option value="newest">{copy.projects.sort.newest}</option>
                <option value="oldest">{copy.projects.sort.oldest}</option>
                <option value="alpha">{copy.projects.sort.alpha}</option>
              </select>
            </div>
          )}
        </div>

        {/* Content */}
        {activeCategory === 'api' ? (
          <ApiShowcaseContent lang={lang} />
        ) : activeCategory === 'opensource' ? (
          <OpenSourceContent lang={lang} />
        ) : visibleProjects.length === 0 ? (
          <div className="rounded-xl bg-surface border border-white/[0.08] p-8 text-center text-sm text-ink-muted">
            {copy.projects.emptyState}
          </div>
        ) : (
          <div
            className={
              isExpandedView
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'
                : 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3.5'
            }
          >
            {visibleProjects.map((project, index) => {
              const category = lang === 'ar' ? project.categoryAr : project.category;

              if (isExpandedView) {
                const isLead = index === 0 && filteredProjects.length > 2;
                return (
                  <article
                    key={project.id}
                    onClick={() => onSelectProject(project)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectProject(project);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`${project.title} — ${category}`}
                    className={`group rounded-xl overflow-hidden bg-surface border border-white/[0.08] hover:border-lime/45 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime ${
                      isLead ? 'md:col-span-2 grid grid-cols-1 sm:grid-cols-12' : 'flex flex-col'
                    }`}
                  >
                    <div
                      className={`relative overflow-hidden bg-canvas ${
                        isLead ? 'sm:col-span-6 h-52 sm:h-full' : 'h-44'
                      }`}
                    >
                      <ProjectThumbnail project={project} />
                      <div className="absolute inset-0 bg-gradient-to-t from-surface/80 via-black/20 to-transparent" />
                    </div>

                    <div
                      className={`p-5 flex flex-col justify-between gap-3 ${
                        isLead ? 'sm:col-span-6' : 'flex-1'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <h3 className="text-base font-bold text-white group-hover:text-lime transition-colors truncate">
                            {project.title}
                          </h3>
                          <span className="text-xs font-mono tabular-nums text-ink-muted shrink-0">
                            {project.year}
                          </span>
                        </div>
                        <p className="text-xs text-ink-muted mb-2.5">{category}</p>
                        <p
                          className={`text-xs sm:text-sm text-ink-secondary leading-relaxed ${
                            isLead ? 'line-clamp-4' : 'line-clamp-2'
                          }`}
                        >
                          {project.summary}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/[0.06]">
                        <span className="text-xs text-ink-muted truncate">
                          {project.stack.join(' · ')}
                        </span>
                        <span className="w-7 h-7 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-lime group-hover:border-lime group-hover:text-canvas transition-colors shrink-0">
                          <ArrowIcon className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </article>
                );
              }

              return (
                <article
                  key={project.id}
                  onClick={() => onSelectProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`${project.title} — ${category}`}
                  className="group relative h-[180px] sm:h-[176px] rounded-xl overflow-hidden bg-surface border border-white/[0.08] hover:border-lime/50 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
                >
                  <div className="absolute inset-0">
                    <ProjectThumbnail project={project} />
                  </div>

                  <div
                    className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/60 to-transparent"
                    aria-hidden="true"
                  />

                  <div className="absolute inset-x-0 bottom-0 p-3.5 flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-[15px] font-bold text-white truncate group-hover:text-lime transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-ink-secondary truncate">
                        {category}
                      </p>
                    </div>

                    <span
                      className="w-7 h-7 rounded-full border border-white/30 bg-black/35 flex items-center justify-center text-white group-hover:bg-lime group-hover:border-lime group-hover:text-canvas transition-colors shrink-0"
                      aria-hidden="true"
                    >
                      <ArrowIcon className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
