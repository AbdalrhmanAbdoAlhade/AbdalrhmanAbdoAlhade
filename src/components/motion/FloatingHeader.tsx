import { useEffect, useState } from "react";
import { ArrowUpRight, Home, Menu, Moon, Sun, Volume2, VolumeX, X } from "lucide-react";
import { useApp } from "@/src/lib/app-context";
import {
  isVoiceSupported,
  setVoiceEnabled,
  speak,
  useSpeakingId,
  useVoiceEnabled,
} from "@/src/lib/voice";
import { PROFILE } from "@/src/data/profile";

const MENU_LINKS = [
  { num: "01", href: "#narrative", ar: "الهندسة المعمارية والمنصات الحية", en: "Engineering & Live Reel" },
  { num: "02", href: "#dial", ar: "العرض التفاعلي للمنصات", en: "Interactive Work Dial" },
  { num: "03", href: "#projects", ar: "معرض الأعمال والمصادر المفتوحة", en: "Selected Work & Archive" },
  { num: "04", href: "#skills", ar: "المهارات والبنية المعمارية", en: "Tech Stack & Architecture" },
  { num: "05", href: "#timeline", ar: "منهجية العمل ومحطات الخبرة", en: "Workflow & Journey" },
  { num: "06", href: "#sites", ar: "دليل المواقع والتطبيقات (+75)", en: "Launched Ecosystem (75+)" },
  { num: "07", href: "#contact", ar: "تواصل معي", en: "Let's Talk" },
];

export function FloatingHeader() {
  const { lang, toggleLang, theme, toggleTheme } = useApp();
  const isAr = lang === "ar";
  const voiceEnabled = useVoiceEnabled();
  const speakingId = useSpeakingId();
  const isSpeaking = speakingId !== null;
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const scrollHome = () => {
    setMenuOpen(false);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[70] flex justify-center px-3 pt-3 sm:px-4 sm:pt-3.5">
        <div className="pointer-events-auto inline-flex h-11 max-w-[calc(100vw-1.5rem)] items-center gap-1 rounded-full border border-[var(--rule)] bg-[var(--surface)]/85 px-1.5 shadow-[0_12px_36px_-14px_rgba(0,0,0,0.22)] backdrop-blur-xl">
          <button
            type="button"
            onClick={scrollHome}
            aria-label={isAr ? "الرئيسية" : "Home"}
            className="grid h-8 w-8 place-items-center rounded-full text-[var(--ink)] transition-colors hover:bg-[var(--chip)]"
          >
            <Home className="h-4 w-4" />
          </button>

          <span className="h-4 w-px bg-[var(--rule)]" aria-hidden="true" />

          <button
            type="button"
            onClick={toggleLang}
            aria-label={isAr ? "Switch to English" : "التحويل للعربية"}
            className="grid h-8 min-w-[36px] place-items-center rounded-full px-2 font-mono text-xs font-bold text-[var(--ink)] transition-colors hover:bg-[var(--chip)]"
          >
            {isAr ? "EN" : "ع"}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isAr ? "تبديل المظهر" : "Toggle theme"}
            className="grid h-8 w-8 place-items-center rounded-full text-[var(--ink)] transition-colors hover:bg-[var(--chip)]"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {isVoiceSupported() && (
            <button
              type="button"
              onClick={() => {
                const next = !voiceEnabled;
                setVoiceEnabled(next);
                if (next) {
                  speak(
                    isAr ? "تم تفعيل التعليق الصوتي." : "Voice narration enabled.",
                    isAr ? "ar" : "en",
                    { id: "header-voice", force: true },
                  );
                }
              }}
              aria-label={
                voiceEnabled
                  ? isAr
                    ? "كتم التعليق الصوتي"
                    : "Mute voice"
                  : isAr
                    ? "تشغيل التعليق الصوتي"
                    : "Enable voice"
              }
              aria-pressed={voiceEnabled}
              title={
                voiceEnabled
                  ? isAr
                    ? "التعليق الصوتي مفعل"
                    : "Voice active"
                  : isAr
                    ? "التعليق الصوتي مكتوم"
                    : "Voice muted"
              }
              className={`inline-flex h-8 items-center justify-center gap-1.5 rounded-full px-2.5 text-xs font-medium transition-colors ${
                isSpeaking
                  ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                  : "text-[var(--ink)] hover:bg-[var(--chip)]"
              }`}
            >
              {voiceEnabled ? (
                <>
                  <Volume2 className="h-4 w-4 text-[var(--accent)]" />
                  {isSpeaking && (
                    <span className="inline-flex h-3 items-end gap-[2px]" aria-hidden="true">
                      <span className="voice-bar-1 h-full w-[2px] rounded-full bg-[var(--accent)]" />
                      <span className="voice-bar-2 h-full w-[2px] rounded-full bg-[var(--accent)]" />
                      <span className="voice-bar-3 h-full w-[2px] rounded-full bg-[var(--accent)]" />
                    </span>
                  )}
                </>
              ) : (
                <VolumeX className="h-4 w-4 text-[var(--muted)]" />
              )}
            </button>
          )}

          <span className="h-4 w-px bg-[var(--rule)]" aria-hidden="true" />

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? (isAr ? "إغلاق القائمة" : "Close menu") : isAr ? "فتح القائمة" : "Open menu"}
            className="grid h-8 w-8 place-items-center rounded-full text-[var(--ink)] transition-colors hover:bg-[var(--chip)]"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Fullscreen Editorial Overlay Menu */}
      {menuOpen && (
        <div
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? "قائمة التنقل" : "Navigation Menu"}
          className="animate-fade-soft fixed inset-0 z-[60] overflow-y-auto overscroll-contain bg-[var(--canvas)]/96 px-5 pt-20 pb-10 backdrop-blur-2xl sm:px-6 sm:pt-24 sm:pb-12"
        >
          <div className="mx-auto flex min-h-full max-w-4xl flex-col justify-between gap-10">
            <div>
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--rule)] pb-5">
                <div>
                  <span dir="ltr" className="font-mono text-lg font-bold text-[var(--ink)]">
                    Abdalrhman<span className="text-[var(--accent)]">.dev</span>
                  </span>
                  <p className="mt-1 text-xs text-[var(--muted)]">
                    {isAr ? PROFILE.title.ar : PROFILE.title.en}
                  </p>
                </div>
              </div>

              <nav aria-label={isAr ? "أقسام الموقع" : "Site sections"}>
                <ul className="space-y-1">
                  {MENU_LINKS.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="group flex min-h-[44px] items-baseline gap-4 py-2 text-[1.2rem] leading-tight text-[var(--muted)] transition-all duration-150 hover:text-[var(--ink)] sm:text-[1.75rem]"
                      >
                        <span className="font-mono text-xs tabular-nums text-[var(--faint)] group-hover:text-[var(--accent)]">
                          {item.num}
                        </span>
                        <span>{isAr ? item.ar : item.en}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--rule)] pt-6 text-sm text-[var(--muted)]">
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                <li>
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[var(--ink)]"
                  >
                    GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[var(--ink)]"
                  >
                    LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.links.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[var(--ink)]"
                  >
                    WhatsApp <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.links.email}
                    className="inline-flex items-center gap-1 transition-colors hover:text-[var(--ink)]"
                  >
                    Email <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>

              <span className="font-mono text-xs">contact@zh-innovation.tech</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
