import { useCallback, useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projectsQueryOptions, type NormalizedProject } from "@/lib/projects";
import { useApp } from "@/lib/app-context";
import { ProjectModal } from "./ProjectModal";

const MAX_ITEMS = 10;

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

function CarouselCard({
  project,
  index,
  onOpen,
}: {
  project: NormalizedProject;
  index: number;
  onOpen: (p: NormalizedProject) => void;
}) {
  const { lang } = useApp();
  const [imgError, setImgError] = useState(false);
  const isAr = lang === "ar";

  return (
    <article
      onClick={() => onOpen(project)}
      className="group relative w-[78vw] max-w-[380px] shrink-0 cursor-pointer snap-start sm:w-[360px]"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border bg-secondary/60 transition-colors group-hover:border-emerald-500/50">
        {project.image && !imgError ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${project.placeholderBg} p-6 text-center`}
          >
            <span className="text-6xl">{project.icon}</span>
          </div>
        )}

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/70 to-transparent p-4">
          <span dir="ltr" className="font-mono text-xs font-bold text-white">
            {pad(index + 1)}
          </span>
          <span
            dir="ltr"
            className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-bold ${
              project.isFeatured
                ? "bg-emerald-400 text-slate-950"
                : "bg-white/15 text-white backdrop-blur"
            }`}
          >
            {project.isFeatured ? "Featured" : "Live"}
          </span>
        </div>
      </div>

      <div className="mt-4">
        <h3 className="line-clamp-1 text-lg font-extrabold text-foreground transition-colors group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
          {project.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {project.shortDescription || project.description}
        </p>
        <div
          dir="ltr"
          className="mt-2 flex flex-wrap gap-x-2 font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400"
        >
          <span>{project.platforms.join(" · ")}</span>
          {project.techStack.slice(0, 3).map((tech) => (
            <span key={tech} className="text-muted-foreground">
              · {tech}
            </span>
          ))}
        </div>
        <span className="sr-only">{isAr ? "افتح التفاصيل" : "Open details"}</span>
      </div>
    </article>
  );
}

export function ProjectsCarousel() {
  const { lang } = useApp();
  const isAr = lang === "ar";
  const { data, isLoading, isError } = useQuery(projectsQueryOptions);

  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<NormalizedProject | null>(null);

  const items = (data ?? [])
    .slice()
    .sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured))
    .slice(0, MAX_ITEMS);

  const updateActive = useCallback(() => {
    const track = trackRef.current;
    if (!track || track.children.length === 0) return;
    const first = track.children[0] as HTMLElement;
    const step = first.offsetWidth + 20; // card width + gap-5
    setActive(Math.min(items.length - 1, Math.round(Math.abs(track.scrollLeft) / step)));
  }, [items.length]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.addEventListener("scroll", updateActive, { passive: true });
    return () => track.removeEventListener("scroll", updateActive);
  }, [updateActive]);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track || track.children.length === 0) return;
    const first = track.children[0] as HTMLElement;
    const step = first.offsetWidth + 20;
    // In RTL, scrollLeft runs negative and "next" means moving left
    const rtl = getComputedStyle(track).direction === "rtl";
    track.scrollBy({ left: direction * step * (rtl ? -1 : 1), behavior: "smooth" });
  };

  if (isError || (!isLoading && items.length === 0)) return null;

  return (
    <section id="work" className="border-b border-border py-12 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-bold tracking-wide text-emerald-600 dark:text-emerald-400 sm:text-sm">
              01 · {isAr ? "أعمال مختارة" : "Selected work"}
            </p>
            <h2 className="mt-2 text-2xl font-black sm:text-4xl">
              {isAr ? "بنيتها كلها من الصفر" : "I built every one of these"}
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <span dir="ltr" className="font-mono text-sm font-bold tabular-nums text-muted-foreground">
              {pad(active + 1)} / {pad(items.length || 1)}
            </span>
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label={isAr ? "السابق" : "Previous"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-secondary/50 transition-colors hover:border-emerald-500/50"
            >
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label={isAr ? "التالي" : "Next"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-secondary/50 transition-colors hover:border-emerald-500/50"
            >
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-4 pb-2 sm:px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))]"
      >
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[4/5] w-[78vw] max-w-[380px] shrink-0 animate-pulse rounded-3xl bg-secondary/60 sm:w-[360px]"
              />
            ))
          : items.map((project, i) => (
              <CarouselCard key={project.id} project={project} index={i} onOpen={setSelected} />
            ))}
      </div>

      <div className="mx-auto mt-6 max-w-6xl px-4 sm:px-6">
        <a
          href="#projects"
          className="text-sm font-bold text-emerald-600 hover:underline dark:text-emerald-400"
        >
          {isAr ? "شوف كل المشاريع ↓" : "See all projects ↓"}
        </a>
      </div>

      <ProjectModal
        project={selected}
        allProjects={items}
        onClose={() => setSelected(null)}
        onSelectProject={setSelected}
      />
    </section>
  );
}