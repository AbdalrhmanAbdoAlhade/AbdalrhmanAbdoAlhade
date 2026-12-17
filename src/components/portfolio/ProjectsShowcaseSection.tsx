import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Search } from "lucide-react";
import { useApp } from "@/src/lib/app-context";
import type { NormalizedProject } from "@/src/lib/projects";
import { GITHUB_HIGHLIGHTS } from "@/src/data/timeline";
import { ScrollMotionText } from "@/src/components/motion/ScrollMotionText";
import { BuddySeat } from "@/src/components/motion/BuddySystem";

interface ProjectsShowcaseSectionProps {
  projects: NormalizedProject[];
  loading: boolean;
  onOpenProject: (project: NormalizedProject) => void;
}

type FilterTab = "all" | "web" | "mobile";
type SortOption = "newest" | "oldest" | "title";

function MatProjectCard({
  project,
  index,
  onOpen,
  isAr,
}: {
  project: NormalizedProject;
  index: number;
  onOpen: (p: NormalizedProject) => void;
  isAr: boolean;
}) {
  const [imgStage, setImgStage] = useState(0);

  useEffect(() => {
    setImgStage(0);
  }, [project.id]);

  const sources = [project.image, project.mockupImage].filter(
    (v): v is string => Boolean(v),
  );
  const src = sources[imgStage] ?? null;

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onOpen(project)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(project);
        }
      }}
      className="group flex min-w-0 cursor-pointer flex-col rounded-[var(--radius-media)] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
    >
      <div className="mat brackets rounded-[var(--radius-media)]">
        {src ? (
          <img
            src={src}
            alt={project.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgStage((s) => s + 1)}
            className="mat-shot"
          />
        ) : (
          <div
            className={`flex h-3/4 w-4/5 items-center justify-center rounded-md bg-gradient-to-br ${project.placeholderBg} text-5xl`}
          >
            {project.icon}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="min-w-0 truncate text-base font-semibold text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
            {project.title}
          </h3>
          <span className="shrink-0 font-mono text-xs tabular-nums text-[var(--faint)]">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[var(--muted)]">
          {project.shortDescription || project.description}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--muted)]">
          <span className="font-medium text-[var(--ink)]">
            {isAr ? project.primaryTypeAr : project.primaryType}
          </span>
          {project.techStack.slice(0, 3).map((tech) => (
            <span key={tech} dir="ltr" className="font-mono text-[11px]">
              · {tech}
            </span>
          ))}
        </div>

        <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[var(--muted)] transition-colors group-hover:text-[var(--ink)]">
          <span>{isAr ? "استعراض التفاصيل" : "Open"}</span>
          <span aria-hidden="true">{isAr ? "←" : "→"}</span>
        </span>
      </div>
    </article>
  );
}

export function ProjectsShowcaseSection({
  projects,
  loading,
  onOpenProject,
}: ProjectsShowcaseSectionProps) {
  const { lang } = useApp();
  const isAr = lang === "ar";
  const trackRef = useRef<HTMLDivElement>(null);

  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState<SortOption>("newest");
  const [expanded, setExpanded] = useState(false);

  const featuredCarousel = useMemo(
    () => projects.filter((p) => p.isFeatured || p.image).slice(0, 8),
    [projects],
  );

  const counts = useMemo(
    () => ({
      all: projects.length,
      web: projects.filter((p) => p.platforms.includes("Web")).length,
      mobile: projects.filter((p) => p.platforms.includes("Mobile")).length,
    }),
    [projects],
  );

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const base = projects.filter((p) => {
      const matchTab =
        activeTab === "all" ||
        (activeTab === "web" && p.platforms.includes("Web")) ||
        (activeTab === "mobile" && p.platforms.includes("Mobile"));
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q));
      return matchTab && matchSearch;
    });

    const sorted = base.slice();
    if (sortOption === "oldest") {
      sorted.sort((a, b) => {
        if (a.endDate && b.endDate) return new Date(a.endDate).getTime() - new Date(b.endDate).getTime();
        if (a.endDate && !b.endDate) return -1;
        if (!a.endDate && b.endDate) return 1;
        return 0;
      });
    } else if (sortOption === "title") {
      sorted.sort((a, b) => a.title.localeCompare(b.title, isAr ? "ar" : "en"));
    }
    return sorted;
  }, [projects, activeTab, searchQuery, sortOption, isAr]);

  const INITIAL_VISIBLE = 6;
  const visibleArchive = expanded ? filtered : filtered.slice(0, INITIAL_VISIBLE);

  const scrollCarousel = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const step = Math.min(400, track.clientWidth * 0.8);
    track.scrollBy({ left: dir * step * (isAr ? -1 : 1), behavior: "smooth" });
  };

  return (
    <section id="projects" className="border-t border-[var(--rule)]">
      {/* 03 · Featured Carousel */}
      <div className="wrap moment">
        <div className="flex flex-col items-center text-center">
          <BuddySeat
            variant="center"
            ar="كل مشروع هنا مطوّر بعناية من الصفر — اختر أي بطاقة للاطلاع على تفاصيله."
            en="Every platform here is built from the ground up — pick any card to inspect its live build."
            className="mb-8"
          />

          <div className="inline-flex items-center gap-2 text-sm font-medium text-[var(--ink)]">
            <span className="font-mono text-xs font-bold tabular-nums text-[var(--accent)]">
              03
            </span>
            <span aria-hidden="true" className="text-[var(--faint)]">
              /
            </span>
            <span>{isAr ? "الأعمال والمنصات" : "Selected Work"}</span>
          </div>

          <ScrollMotionText
            as="h2"
            className="mt-8 max-w-[34ch] text-2xl font-semibold tracking-tight sm:text-3xl"
            text={
              isAr
                ? "منصات SaaS، أنظمة فوترة إلكترونية، وتطبيقات جوال في الإنتاج."
                : "Multi-tenant SaaS, ZATCA e-invoicing, and production mobile apps."
            }
            mutedTail={
              isAr
                ? "منصات حقيقية متكاملة عبر قطاعات التقنية المالية، المحاماة، التجارة الإلكترونية، والخدمات اللوجستية."
                : "Real platforms delivered across finance, legal tech, e-commerce, and logistics."
            }
          />
        </div>

        {/* Carousel Controls */}
        <div className="mt-12 flex items-center justify-between gap-4">
          <span className="font-mono text-xs text-[var(--muted)] tabular-nums">
            {isAr ? "منصات مميزة" : "Featured Builds"} ({featuredCarousel.length})
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollCarousel(-1)}
              aria-label={isAr ? "السابق" : "Previous"}
              className="grid h-10 w-10 place-items-center rounded-full border border-[var(--rule)] text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
            >
              {isAr ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel(1)}
              aria-label={isAr ? "التالي" : "Next"}
              className="grid h-10 w-10 place-items-center rounded-full border border-[var(--rule)] text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
            >
              {isAr ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Horizontal Snap Carousel */}
        <div
          ref={trackRef}
          className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
        >
          {featuredCarousel.map((p, idx) => (
            <div key={p.id} className="w-full shrink-0 snap-start sm:w-[340px]">
              <MatProjectCard project={p} index={idx} onOpen={onOpenProject} isAr={isAr} />
            </div>
          ))}
        </div>

        {/* Full Searchable Archive */}
        <div className="mt-16 border-t border-[var(--rule)] pt-12 sm:mt-20 sm:pt-14">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="flex w-full rounded-xl border border-[var(--rule)] bg-[var(--wash)] p-1 sm:inline-flex sm:w-auto">
              {(
                [
                  { id: "all", label: isAr ? "الكل" : "All", count: counts.all },
                  { id: "web", label: isAr ? "الويب" : "Web", count: counts.web },
                  { id: "mobile", label: isAr ? "الجوال" : "Mobile", count: counts.mobile },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setExpanded(false);
                  }}
                  className={`flex-1 rounded-lg px-2.5 py-2 text-[11px] font-semibold whitespace-nowrap transition-colors sm:flex-none sm:px-4 sm:text-xs ${
                    activeTab === tab.id
                      ? "bg-[var(--surface)] text-[var(--ink)] shadow-xs"
                      : "text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {tab.label}{" "}
                  <span className="font-mono opacity-65 tabular-nums">({tab.count})</span>
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center md:w-[420px]">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isAr ? "ابحث باسم المشروع أو التقنية..." : "Search projects or stack..."}
                  className="min-h-[44px] w-full rounded-xl border border-[var(--rule)] bg-[var(--surface)] pe-3 ps-10 text-base text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none sm:min-h-[42px] sm:text-sm"
                />
              </div>

              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value as SortOption)}
                aria-label={isAr ? "ترتيب المشاريع" : "Sort projects"}
                className="min-h-[44px] rounded-xl border border-[var(--rule)] bg-[var(--surface)] px-3 text-base font-medium text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none sm:min-h-[42px] sm:text-xs"
              >
                <option value="newest">{isAr ? "المميزة والأحدث" : "Featured & Newest"}</option>
                <option value="oldest">{isAr ? "الأقدم أولاً" : "Oldest"}</option>
                <option value="title">{isAr ? "أبجدياً" : "A–Z"}</option>
              </select>
            </div>
          </div>

          {loading && projects.length === 0 ? (
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="aspect-[10/7] animate-pulse rounded-2xl bg-[var(--wash)]" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="mt-12 rounded-2xl border border-[var(--rule)] p-10 text-center">
              <p className="text-sm text-[var(--muted)]">
                {isAr ? "لا توجد مشاريع مطابقة لبحثك." : "No matching projects found."}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("all");
                  setSearchQuery("");
                }}
                className="mt-4 rounded-lg border border-[var(--rule)] px-4 py-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)]"
              >
                {isAr ? "إعادة ضبط الفلاتر" : "Reset filters"}
              </button>
            </div>
          ) : (
            <>
              <div className="mt-10 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {visibleArchive.map((project, idx) => (
                  <MatProjectCard
                    key={project.id}
                    project={project}
                    index={idx}
                    onOpen={onOpenProject}
                    isAr={isAr}
                  />
                ))}
              </div>

              {filtered.length > INITIAL_VISIBLE && (
                <div className="mt-12 text-center">
                  <button
                    type="button"
                    onClick={() => setExpanded((e) => !e)}
                    data-metal=""
                    className="rounded-full px-6 py-2.5 text-sm font-semibold"
                  >
                    {expanded
                      ? isAr
                        ? "عرض أقل"
                        : "Show less"
                      : isAr
                        ? `عرض كل المشاريع (${filtered.length})`
                        : `Show all (${filtered.length})`}
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Real GitHub Open Source Highlights */}
        <div className="mt-20 border-t border-[var(--rule)] pt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-[var(--ink)] sm:text-xl">
                {isAr ? "مستودعات مفتوحة المصدر على GitHub" : "Open Source on GitHub"}
              </h3>
              <p className="mt-1 text-sm text-[var(--muted)]">
                {isAr
                  ? "أطر عمل، محركات SaaS، وواجهات برمجية منشورة مفتوحة المصدر على GitHub."
                  : "Frameworks, SaaS engines, and production APIs published on my GitHub."}
              </p>
            </div>
            <a
              href="https://github.com/AbdalrhmanAbdoAlhade?tab=repositories"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--ink)] sm:min-h-0"
            >
              <Github className="h-4 w-4" />
              <span>@AbdalrhmanAbdoAlhade</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GITHUB_HIGHLIGHTS.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="group flex min-w-0 flex-col justify-between rounded-2xl border border-[var(--rule)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--accent)]"
              >
                <div>
                  <div dir="ltr" className="flex items-center justify-between gap-2">
                    <span className="truncate font-mono text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--accent)]">
                      {repo.name}
                    </span>
                    <span className="font-mono text-xs text-[var(--muted)]">{repo.language}</span>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
                    {isAr ? repo.descriptionAr : repo.descriptionEn}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--rule)] pt-3 text-xs text-[var(--muted)]">
                  <span>{isAr ? "استعراض المستودع" : "View repository"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
