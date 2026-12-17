import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import { useApp } from "@/src/lib/app-context";
import {
  SNAPSHOT_PROJECTS,
  type NormalizedProject,
} from "@/src/lib/projects";
import { ScrollMotionText } from "@/src/components/motion/ScrollMotionText";
import { BuddySeat } from "@/src/components/motion/BuddySystem";

interface NarrativeShowcaseSectionProps {
  projects: NormalizedProject[];
  onOpenProject: (project: NormalizedProject) => void;
}

export function NarrativeShowcaseSection({
  projects,
  onOpenProject,
}: NarrativeShowcaseSectionProps) {
  const { lang } = useApp();
  const isAr = lang === "ar";

  // Search live API first, then local snapshots.
  const findProject = (sourceId: number): NormalizedProject | undefined => {
    return (
      projects.find((project) =>
        project.sourceIds.some((id) => Number(id) === sourceId)
      ) ??
      SNAPSHOT_PROJECTS.find((project) =>
        project.sourceIds.some((id) => Number(id) === sourceId)
      )
    );
  };

  // Find a project by its title or identifying keywords.
  const findProjectByKeywords = (
    keywords: string[]
  ): NormalizedProject | undefined => {
    const allProjects = [...projects, ...SNAPSHOT_PROJECTS];

    return allProjects.find((project) => {
      const searchableText = [
        project.title,
        project.rawTitle,
        project.shortDescription,
        project.description,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return keywords.some((keyword) =>
        searchableText.includes(keyword.toLowerCase())
      );
    });
  };

  // 01 - ZEN Cafe
  const zenCafe = findProject(30);

  // 02 - Zala3ba
  const zala3ba = findProject(36);

  // 03 - GEFCO
  const gefco = findProject(33);

  // 04 - FAZ-AN
  const fazAn = findProject(6);

  // 05 - Quran.com
  const quran = findProject(37);

  // 06 - Taswaq / QuickCart
  const taswaq = findProjectByKeywords([
    "taswaq",
    "تسواق",
    "quickcart",
  ]);

  // Keep the official FAZ-AN website presentation.
  const fazAnProject: NormalizedProject | undefined = fazAn
    ? {
        ...fazAn,
        id: "faz-an-showcase",
        title: isAr
          ? "FAZ – منصة فاز للسفر والسياحة"
          : "FAZ-AN",
        rawTitle: "FAZ – منصة فاز للسفر والسياحة",
        description: isAr
          ? "الموقع الرسمي لمنصة فاز للسفر والسياحة."
          : "Official FAZ-AN website.",
        shortDescription: isAr
          ? "الموقع الرسمي لمنصة فاز للسفر والسياحة."
          : "Official FAZ-AN website.",
        fullDescriptionFormatted: isAr
          ? "الموقع الرسمي لمنصة فاز للسفر والسياحة."
          : "Official FAZ-AN website.",
        liveLink: "https://faz-an.com/",
        isGooglePlay: false,
        platforms: ["Web"],
        primaryType: "Web",
        primaryTypeAr: "موقع إلكتروني",
      }
    : undefined;

  // Only these six projects are displayed in this section.
  // No other API projects will appear here.
  const reelItems: NormalizedProject[] = [
    zenCafe,
    zala3ba,
    gefco
      ? {
          ...gefco,
          title: "GEFCO",
        }
      : undefined,
    fazAnProject,
    quran,
    taswaq,
  ].filter(
    (project): project is NormalizedProject => Boolean(project)
  );

  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [failedStage, setFailedStage] = useState<
    Record<string, number>
  >({});
  const touchStartXRef = useRef<number | null>(null);

  const safeIdx =
    reelItems.length > 0 ? activeIdx % reelItems.length : 0;

  useEffect(() => {
    if (paused || hovered || reelItems.length <= 1) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % reelItems.length);
    }, 4500);

    return () => clearInterval(id);
  }, [paused, hovered, reelItems.length]);

  const current = reelItems[safeIdx];

  const handleOpenProject = () => {
    if (!current) return;

    if (current.id === "faz-an-showcase") {
      window.open(
        "https://faz-an.com/",
        "_blank",
        "noopener,noreferrer"
      );
      return;
    }

    onOpenProject(current);
  };

  return (
    <section id="narrative" className="border-t border-[var(--rule)]">
      {/* 01 · Engineering Narrative */}
      <div className="wrap moment">
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 text-sm font-medium text-[var(--ink)]">
            <span className="font-mono text-xs font-bold tabular-nums text-[var(--accent)]">
              01
            </span>

            <span aria-hidden="true" className="text-[var(--faint)]">
              /
            </span>

            <span>
              {isAr ? "الهندسة المعمارية" : "Engineering"}
            </span>
          </div>

          <ScrollMotionText
            as="h2"
            className="mt-10 max-w-[34ch] text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl"
            text={
              isAr
                ? "أكثر من ست سنوات في هندسة المنصات السحابية، عزل المستأجرين، ومحركات الدفع والفوترة."
                : "Over six years engineering multi-tenant cloud platforms, payment engines, and ZATCA systems."
            }
            mutedTail={
              isAr
                ? "من تطوير إطار عمل PHP نقي بلا اعتماديات خارجية، إلى إدارة ملايين الطلبات شهرياً في بيئة الإنتاج."
                : "From authoring a zero-dependency PHP micro-framework to serving millions of monthly production requests."
            }
          />

          {/* Open Source Spotlight */}
          <a
            href="https://github.com/AbdalrhmanAbdoAlhade/ZH-Zephyr"
            target="_blank"
            rel="noreferrer"
            className="group mt-12 flex w-full max-w-md items-center gap-4 rounded-2xl border border-[var(--rule)] bg-[var(--surface)] p-3 text-start transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:shadow-md"
          >
            <div className="grid h-14 w-16 shrink-0 place-items-center rounded-xl bg-[var(--chip)] font-mono text-xs font-bold text-[var(--accent)]">
              PHP 8+
            </div>

            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold text-[var(--ink)]">
                ZH-Zephyr Micro-Framework
              </div>

              <div className="mt-0.5 flex items-center gap-1.5 truncate text-xs text-[var(--muted)] group-hover:text-[var(--ink)]">
                <span className="truncate">
                  {isAr
                    ? "إطار عمل MVC خفيف وعالي الأداء بلغة PHP على GitHub"
                    : "Zero-dependency pure PHP MVC on GitHub"}
                </span>

                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </div>
            </div>
          </a>

          <div className="mt-10">
            <BuddySeat
              variant="center"
              ar="هندسة متقنة من تصميم قاعدة البيانات وحتى واجهة المستخدم — دون حلول ترقيعية."
              en="Clean architecture from database schema to user interface — no shortcuts."
            />
          </div>
        </div>
      </div>

      {/* Live Platform Showcase Reel */}
      {current && (
        <div className="wrap pt-2 pb-14">
          <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onTouchStart={(e) => {
              touchStartXRef.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartXRef.current === null || reelItems.length <= 1) return;
              const endX = e.changedTouches[0]?.clientX;
              const startX = touchStartXRef.current;
              touchStartXRef.current = null;
              if (typeof endX !== "number") return;
              const dx = endX - startX;
              if (Math.abs(dx) < 40) return;
              const dir = dx < 0 ? 1 : -1;
              const step = isAr ? -dir : dir;
              setActiveIdx((prev) => (prev + step + reelItems.length) % reelItems.length);
            }}
            className="relative mx-auto w-full overflow-hidden rounded-[var(--radius-media)] border border-[var(--rule)] bg-[var(--wash)] shadow-[0_24px_64px_-24px_rgba(0,0,0,0.22)]"
          >
            <div className="relative flex min-h-[370px] w-full flex-col justify-between overflow-hidden sm:block sm:aspect-video sm:max-h-[74svh] sm:min-h-0">
              {reelItems.map((item, idx) => {
                const stage = failedStage[String(item.id)] ?? 0;
                const sources = [item.image, item.mockupImage].filter(
                  (v): v is string => Boolean(v)
                );
                const src = sources[stage] ?? null;

                return (
                  <div
                    key={item.id}
                    className={`absolute inset-0 transition-all duration-700 ${
                      idx === safeIdx
                        ? "scale-100 opacity-100"
                        : "pointer-events-none scale-[1.03] opacity-0"
                    }`}
                  >
                    {src ? (
                      <img
                        src={src}
                        alt={item.title}
                        loading={idx === 0 ? "eager" : "lazy"}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedStage((prev) => ({
                            ...prev,
                            [String(item.id)]:
                              (prev[String(item.id)] ?? 0) + 1,
                          }))
                        }
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div
                        className={`grid h-full w-full place-items-center bg-gradient-to-br ${item.placeholderBg} text-7xl`}
                      >
                        {item.icon}
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/55 sm:from-black/85 sm:via-black/35 sm:to-black/25" />
                  </div>
                );
              })}

              {/* Progress Bars */}
              <div className="relative z-10 flex gap-1.5 px-4 pt-3.5 sm:absolute sm:inset-x-8 sm:top-4 sm:px-0 sm:pt-0">
                {reelItems.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-label={item.title}
                    className="relative h-1 flex-1 rounded-full bg-white/25 transition-colors after:absolute after:inset-x-0 after:-inset-y-3 after:content-[''] hover:bg-white/45"
                  >
                    <span
                      className={`block h-full overflow-hidden rounded-full bg-white transition-all duration-500 ${
                        idx === safeIdx
                          ? "w-full"
                          : idx < safeIdx
                            ? "w-full opacity-60"
                            : "w-0"
                      }`}
                    />
                  </button>
                ))}
              </div>

              {/* Top Overlay Bar */}
              <div className="relative z-10 flex items-center justify-between gap-2 px-4 pt-3 text-white sm:px-8 sm:pt-9">
                <div className="flex min-w-0 items-center gap-2 font-mono text-xs sm:gap-3">
                  <span className="shrink-0 tabular-nums opacity-85">
                    {String(safeIdx + 1).padStart(2, "0")} /{" "}
                    {String(reelItems.length).padStart(2, "0")}
                  </span>

                  <span className="opacity-40">·</span>

                  <span className="truncate">
                    {isAr
                      ? current.primaryTypeAr
                      : current.primaryType}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIdx(
                        (prev) =>
                          (prev - 1 + reelItems.length) %
                          reelItems.length
                      )
                    }
                    aria-label={isAr ? "السابق" : "Previous"}
                    className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-black/35 text-white backdrop-blur-md transition-colors hover:bg-black/60"
                  >
                    {isAr ? (
                      <ChevronRight className="h-4 w-4" />
                    ) : (
                      <ChevronLeft className="h-4 w-4" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    aria-label={
                      paused
                        ? isAr
                          ? "تشغيل"
                          : "Play"
                        : isAr
                          ? "إيقاف مؤقت"
                          : "Pause"
                    }
                    className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-black/35 text-white backdrop-blur-md transition-colors hover:bg-black/60"
                  >
                    {paused ? (
                      <Play className="h-3.5 w-3.5" />
                    ) : (
                      <Pause className="h-3.5 w-3.5" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setActiveIdx(
                        (prev) => (prev + 1) % reelItems.length
                      )
                    }
                    aria-label={isAr ? "التالي" : "Next"}
                    className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-black/35 text-white backdrop-blur-md transition-colors hover:bg-black/60"
                  >
                    {isAr ? (
                      <ChevronLeft className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Bottom Caption & Action */}
              <div className="relative z-10 mt-auto flex flex-col justify-between gap-3.5 px-4 pt-12 pb-5 text-white sm:absolute sm:inset-x-8 sm:bottom-10 sm:mt-0 sm:flex-row sm:items-end sm:px-0 sm:pt-0 sm:pb-0">
                <div className="max-w-2xl">
                  <h3 className="text-lg font-bold tracking-tight sm:text-3xl">
                    {current.id === taswaq?.id
                      ? isAr
                        ? "تسواق (Taswaq) - منصة QuickCart للتوصيل"
                        : "Taswaq - QuickCart Delivery Platform"
                      : current.title}
                  </h3>

                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/85 sm:text-sm">
                    {current.shortDescription}
                  </p>

                  <div
                    dir="ltr"
                    className="mt-2.5 flex flex-wrap gap-x-2 gap-y-1 font-mono text-[11px] text-emerald-300"
                  >
                    {current.techStack.slice(0, 4).map((tech, i) => (
                      <span key={tech}>
                        {i > 0 ? "· " : ""}
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleOpenProject}
                  className="inline-flex min-h-[42px] shrink-0 items-center gap-2 self-start rounded-full border border-white/25 bg-white/15 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-white hover:text-black sm:min-h-0 sm:self-end sm:text-sm"
                >
                  <span>
                    {current.id === "faz-an-showcase"
                      ? isAr
                        ? "زيارة الموقع"
                        : "Visit Website"
                      : isAr
                        ? "استعراض تفاصيل المنصة"
                        : "Inspect System"}
                  </span>

                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Sticky Floating Buddy Chat Seat */}
          <div className="relative z-20 mt-4 flex justify-center sm:sticky sm:bottom-5">
            <BuddySeat
              variant="chat"
              ar="جميع هذه المنصات تعمل فعلياً في الإنتاج — اختر أي منصة لاستعراض تفاصيلها ومعماريتها."
              en="Every platform in this reel runs live in production — click any to inspect its architecture."
            />
          </div>
        </div>
      )}
    </section>
  );
}
