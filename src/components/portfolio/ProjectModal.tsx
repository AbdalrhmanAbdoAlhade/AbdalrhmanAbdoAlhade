import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Calendar, Clock, ExternalLink, Github, Square, Volume2, X } from "lucide-react";
import { useApp } from "@/src/lib/app-context";
import { isVoiceSupported, stopSpeaking, toggleSpeak, useSpeakingId } from "@/src/lib/voice";
import type { NormalizedProject } from "@/src/lib/projects";

interface ProjectModalProps {
  project: NormalizedProject | null;
  allProjects: NormalizedProject[];
  onClose: () => void;
  onSelectProject: (p: NormalizedProject) => void;
}

export function ProjectModal({
  project,
  allProjects,
  onClose,
  onSelectProject,
}: ProjectModalProps) {
  const { lang } = useApp();
  const isAr = lang === "ar";
  const [viewMode, setViewMode] = useState<"main" | "mockup">("main");
  const [imgStage, setImgStage] = useState(0);
  const speakingId = useSpeakingId();
  const modalSpeechId = project ? `project-modal-${project.id}` : "";
  const isSpeaking = speakingId === modalSpeechId;

  useEffect(() => {
    setViewMode("main");
    setImgStage(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) {
      return;
    }
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const currentIndex = allProjects.findIndex((p) => p.id === project.id);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        stopSpeaking();
        onClose();
      }
      if (e.key === "ArrowRight" && currentIndex >= 0) {
        stopSpeaking();
        const next = isAr
          ? allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length]
          : allProjects[(currentIndex + 1) % allProjects.length];
        if (next) onSelectProject(next);
      }
      if (e.key === "ArrowLeft" && currentIndex >= 0) {
        stopSpeaking();
        const prevItem = isAr
          ? allProjects[(currentIndex + 1) % allProjects.length]
          : allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];
        if (prevItem) onSelectProject(prevItem);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, allProjects, onClose, onSelectProject, isAr]);

  if (!project) return null;

  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const hasNav = allProjects.length > 1 && currentIndex >= 0;
  const goPrev = () => {
    if (!hasNav) return;
    stopSpeaking();
    onSelectProject(allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length]);
  };
  const goNext = () => {
    if (!hasNav) return;
    stopSpeaking();
    onSelectProject(allProjects[(currentIndex + 1) % allProjects.length]);
  };

  const hasBothImages = Boolean(project.image && project.mockupImage);
  const preferredSrc = viewMode === "mockup" && project.mockupImage ? project.mockupImage : project.image;
  const fallbackSrc = viewMode === "mockup" ? project.image : project.mockupImage;
  const sources = [preferredSrc, fallbackSrc].filter((v): v is string => Boolean(v));
  const activeSrc = sources[imgStage] ?? null;

  const descriptionBlocks = project.description
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  const spokenSummary = `${project.title}. ${project.shortDescription || project.description}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={() => {
        stopSpeaking();
        onClose();
      }}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-3 backdrop-blur-md sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-fade-soft relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--rule)] bg-[var(--surface)] shadow-2xl sm:rounded-3xl"
      >
        {/* Top Modal Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--rule)] px-4 py-3 sm:gap-4 sm:px-7 sm:py-3.5">
          <div className="flex min-w-0 flex-1 items-center gap-2 text-xs text-[var(--muted)] sm:gap-2.5">
            <span className="truncate">{isAr ? project.primaryTypeAr : project.primaryType}</span>
            {project.isFeatured && (
              <>
                <span aria-hidden="true" className="shrink-0">·</span>
                <span className="shrink-0 font-semibold text-[var(--accent)]">
                  {isAr ? "منصة مميزة" : "Featured"}
                </span>
              </>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {isVoiceSupported() && (
              <button
                type="button"
                onClick={() => toggleSpeak(spokenSummary, isAr ? "ar" : "en", modalSpeechId)}
                aria-label={isSpeaking ? (isAr ? "إيقاف" : "Stop") : isAr ? "استمع" : "Listen"}
                className={`inline-flex h-9 w-9 items-center justify-center gap-1.5 rounded-full border text-xs font-medium transition-colors sm:w-auto sm:px-3 ${
                  isSpeaking
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "border-[var(--rule)] text-[var(--ink)] hover:border-[var(--accent)]"
                }`}
              >
                {isSpeaking ? (
                  <>
                    <Square className="h-3 w-3 fill-current" />
                    <span className="hidden sm:inline">{isAr ? "إيقاف" : "Stop"}</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{isAr ? "استمع" : "Listen"}</span>
                  </>
                )}
              </button>
            )}
            {hasNav && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={isAr ? "المشروع السابق" : "Previous project"}
                  className="grid h-9 w-9 place-items-center rounded-full border border-[var(--rule)] text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
                >
                  {isAr ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={isAr ? "المشروع التالي" : "Next project"}
                  className="grid h-9 w-9 place-items-center rounded-full border border-[var(--rule)] text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
                >
                  {isAr ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => {
                stopSpeaking();
                onClose();
              }}
              aria-label={isAr ? "إغلاق" : "Close"}
              className="grid h-9 w-9 place-items-center rounded-full border border-[var(--rule)] text-[var(--ink)] transition-colors hover:bg-[var(--wash)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div key={project.id} className="animate-fade-soft overflow-y-auto overscroll-contain p-4 sm:p-8">
          <div className="mat relative rounded-2xl">
            {activeSrc ? (
              <img
                src={activeSrc}
                alt={project.title}
                referrerPolicy="no-referrer"
                onError={() => setImgStage((s) => s + 1)}
                className="mat-shot max-h-[380px] object-cover"
              />
            ) : (
              <div
                className={`flex h-64 w-4/5 items-center justify-center rounded-xl bg-gradient-to-br ${project.placeholderBg} text-6xl`}
              >
                {project.icon}
              </div>
            )}

            {hasBothImages && imgStage === 0 && (
              <div className="absolute bottom-3 end-3 z-10 inline-flex rounded-full border border-[var(--rule)] bg-[var(--surface)]/90 p-0.5 text-[11px] font-medium shadow-md backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => {
                    setViewMode("main");
                    setImgStage(0);
                  }}
                  className={`rounded-full px-2.5 py-1 transition-colors ${
                    viewMode === "main"
                      ? "bg-[var(--ink)] text-[var(--canvas)]"
                      : "text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {isAr ? "العرض الأساسي" : "Preview"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setViewMode("mockup");
                    setImgStage(0);
                  }}
                  className={`rounded-full px-2.5 py-1 transition-colors ${
                    viewMode === "mockup"
                      ? "bg-[var(--ink)] text-[var(--canvas)]"
                      : "text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {isAr ? "نموذج العرض" : "Mockup"}
                </button>
              </div>
            )}
          </div>

          <div className="mt-7">
            <h2 className="text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
              {project.title}
            </h2>

            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--muted)]">
              {(project.formattedDateAr || project.formattedDateEn) && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{isAr ? project.formattedDateAr : project.formattedDateEn}</span>
                </span>
              )}
              {(project.durationAr || project.durationEn) && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{isAr ? project.durationAr : project.durationEn}</span>
                </span>
              )}
            </div>

            {project.techStack.length > 0 && (
              <div
                dir="ltr"
                className="mt-5 flex flex-wrap gap-x-3 gap-y-1.5 border-y border-[var(--rule)] py-3 font-mono text-xs text-[var(--muted)]"
              >
                {project.techStack.map((tech, idx) => (
                  <span key={tech}>
                    {idx > 0 ? "· " : ""}
                    <span className="text-[var(--ink)]">{tech}</span>
                  </span>
                ))}
              </div>
            )}

            <div className="mt-5 space-y-4 text-sm leading-[1.85] text-[var(--muted)] sm:text-[15px]">
              {descriptionBlocks.map((block, bIdx) => {
                const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
                const isBulletBlock = lines.length > 0 && lines.every((l) => l.startsWith("•"));
                if (isBulletBlock) {
                  return (
                    <ul key={bIdx} className="space-y-2 rounded-2xl border border-[var(--rule)]/70 bg-[var(--wash)]/55 p-4">
                      {lines.map((line, lIdx) => (
                        <li key={lIdx} className="flex items-start gap-2.5 text-[var(--ink)]">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                          <span className="text-[var(--muted)]">{line.replace(/^•\s*/, "")}</span>
                        </li>
                      ))}
                    </ul>
                  );
                }
                return (
                  <p key={bIdx} className="whitespace-pre-line">
                    {block}
                  </p>
                );
              })}
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  data-metal=""
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[var(--radius-button)] px-5 py-2.5 text-sm font-semibold sm:min-h-0 sm:w-auto"
                >
                  <span>
                    {project.isGooglePlay
                      ? isAr
                        ? "عرض على Google Play"
                        : "Open on Google Play"
                      : isAr
                        ? "زيارة الموقع الحي"
                        : "Visit Live Platform"}
                  </span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
              {project.githubLink && (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[var(--radius-button)] border border-[var(--rule)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] sm:min-h-0 sm:w-auto"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
