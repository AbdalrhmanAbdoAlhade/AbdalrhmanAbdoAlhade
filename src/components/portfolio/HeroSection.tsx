import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "motion/react";
import { Square, Volume2 } from "lucide-react";
import { useApp } from "@/src/lib/app-context";
import { PROFILE } from "@/src/data/profile";
import { BUDDY_GREETING, VoiceEqualizer } from "@/src/components/motion/BuddySystem";
import { MagneticMetalLink } from "@/src/components/motion/MagneticButton";
import {
  getPreferredVoiceURI,
  setPreferredVoiceURI,
  setVoiceEnabled,
  speak,
  stopSpeaking,
  useAvailableVoices,
  useSpeakingId,
  useSpeakingProgress,
  useVoiceEnabled,
  useVoiceNotice,
} from "@/src/lib/voice";

function RecordCounter({
  to,
  prefix = "",
  suffix = "",
}: {
  to: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVal(to);
      return;
    }
    const ctrl = animate(0, to, {
      duration: 1.25,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => ctrl.stop();
  }, [inView, to]);

  return (
    <span ref={ref} dir="ltr" className="tabular-nums">
      {prefix}
      {val}
      {suffix}
    </span>
  );
}

const CAPABILITIES = [
  {
    num: "01",
    arTitle: "بنية SaaS متعددة المستأجرين",
    enTitle: "Multi-Tenant SaaS Isolation",
    arSub: "عزل تام لقواعد البيانات مع مصفوفة صلاحيات دقيقة (RBAC)",
    enSub: "Database & middleware isolation with granular RBAC",
  },
  {
    num: "02",
    arTitle: "الأنظمة المالية والفوترة الإلكترونية",
    enTitle: "Double-Entry & ZATCA Phase 2",
    arSub: "قيود محاسبية مزدوجة متوازنة وتوقيع XML متوافق مع ZATCA",
    enSub: "Atomic double-entry ledgers & cryptographic XML signing",
  },
  {
    num: "03",
    arTitle: "أداء فائق وتجربة تفاعلية",
    enTitle: "Go Workers & React Interfaces",
    arSub: "خدمات Go عالية التزامن وواجهات React سلسة وسريعة",
    enSub: "High-concurrency backend APIs & crisp reactive UIs",
  },
];

function HeroBuddyDock({ isAr }: { isAr: boolean }) {
  const { lang } = useApp();
  const voiceEnabled = useVoiceEnabled();
  const speakingId = useSpeakingId();
  const speakingProgress = useSpeakingProgress();
  const voiceNotice = useVoiceNotice();
  const isSpeaking = speakingId === "guide";
  const [selectedVoice, setSelectedVoice] = useState<string>(
    () => getPreferredVoiceURI(lang) ?? "",
  );
  const availableVoices = useAvailableVoices(lang);

  useEffect(() => {
    setSelectedVoice(getPreferredVoiceURI(lang) ?? "");
  }, [lang]);

  const caption = isAr ? BUDDY_GREETING.ar : BUDDY_GREETING.en;
  const words = caption.trim().split(/\s+/);
  const activeWordLimit = isSpeaking
    ? Math.max(1, Math.ceil(speakingProgress * words.length))
    : words.length;

  const handleActivate = () => {
    if (!voiceEnabled) {
      setVoiceEnabled(true);
      speak(caption, lang, { id: "guide", force: true });
      return;
    }
    if (isSpeaking) {
      stopSpeaking();
      return;
    }
    speak(caption, lang, { id: "guide", force: true });
  };

  return (
    <div className="w-full shrink-0 md:w-[23.5rem]">
      <button
        type="button"
        onClick={handleActivate}
        aria-label={
          !voiceEnabled
            ? isAr
              ? "اضغط لبدء الشرح الصوتي مع المرشد التفاعلي"
              : "Tap to start the voice tour"
            : isSpeaking
              ? isAr
                ? "إيقاف الشرح الصوتي"
                : "Stop voice narration"
              : isAr
                ? "إعادة تشغيل الشرح الصوتي"
                : "Replay voice narration"
        }
        className={`group relative flex w-full items-center gap-3 rounded-2xl border p-3.5 text-start transition-all duration-300 sm:gap-4 sm:p-4 ${
          !voiceEnabled
            ? "border-[var(--accent)]/35 bg-[var(--surface)] shadow-[0_14px_40px_-18px_rgba(4,120,87,0.28)] hover:-translate-y-0.5 hover:border-[var(--accent)]"
            : isSpeaking
              ? "border-[var(--accent)] bg-[var(--surface)] shadow-[0_12px_32px_-16px_rgba(4,120,87,0.25)]"
              : "border-[var(--rule)] bg-[var(--wash)]/70 hover:border-[var(--accent)]/60"
        }`}
      >
        {/* Avatar Dock Seat with Inviting Halo Rings when Voice is Idle */}
        <span className="relative flex h-[64px] w-[64px] shrink-0 items-center justify-center sm:h-[74px] sm:w-[74px]">
          {!voiceEnabled && (
            <>
              <span
                aria-hidden="true"
                className="buddy-invite-ring pointer-events-none absolute inset-0 rounded-full border border-[var(--accent)]/60"
              />
              <span
                aria-hidden="true"
                className="buddy-invite-ring-delayed pointer-events-none absolute inset-0 rounded-full border border-[var(--accent)]/40"
              />
            </>
          )}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-1 rounded-full transition-colors ${
              !voiceEnabled ? "bg-[var(--accent-soft)]" : "bg-transparent"
            }`}
          />
          <span
            className="buddy-seat-spot relative z-10 !h-[52px] !w-[52px] sm:!h-[64px] sm:!w-[64px]"
            data-buddy-seat=""
            aria-hidden="true"
          />
        </span>

        {/* Interactive Invite / Live Voice Caption */}
        <div className="min-w-0 flex-1">
          {!voiceEnabled ? (
            <>
              <div className="flex items-center gap-2 text-xs font-bold text-[var(--accent)]">
                <Volume2 className="h-3.5 w-3.5 shrink-0" />
                <span>
                  {isAr
                    ? "اضغط على المساعد التفاعلي للشرح الصوتي"
                    : "Tap avatar for voice tour"}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)] transition-colors group-hover:text-[var(--ink)]">
                {isAr
                  ? "سيرافقك الدليل الصوتي لشرح المنصات والأقسام تلقائياً أثناء التصفح."
                  : "Your guide will narrate platforms and sections as you scroll."}
              </p>
            </>
          ) : voiceNotice ? (
            <p className="text-xs leading-relaxed text-amber-700 dark:text-amber-300">
              {voiceNotice}
            </p>
          ) : (
            <>
              <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[var(--accent)]">
                <span className="inline-flex items-center gap-1.5">
                  <VoiceEqualizer active={isSpeaking} />
                  <span>
                    {isSpeaking
                      ? isAr
                        ? "جارٍ الشرح الصوتي..."
                        : "Narrating tour..."
                      : isAr
                        ? "الدليل الصوتي مفعّل"
                        : "Voice tour active"}
                  </span>
                </span>
                {isSpeaking && <Square className="h-2.5 w-2.5 fill-current" />}
              </div>
              <p className="buddy-say mt-1.5 line-clamp-3 text-xs leading-relaxed">
                {words.map((word, idx) => (
                  <span
                    key={idx}
                    className={
                      isSpeaking
                        ? idx < activeWordLimit
                          ? "said speaking-word"
                          : undefined
                        : "said"
                    }
                  >
                    {word}
                    {idx < words.length - 1 ? " " : ""}
                  </span>
                ))}
              </p>
            </>
          )}
        </div>
      </button>

      {voiceEnabled && availableVoices.length > 1 && (
        <div className="mt-2 flex items-center justify-between gap-2 px-1 text-[11px] text-[var(--muted)]">
          <label htmlFor="voice-picker" className="shrink-0">
            {isAr ? "نبرة الصوت:" : "Voice:"}
          </label>
          <select
            id="voice-picker"
            value={selectedVoice || availableVoices[0]?.voiceURI || ""}
            onChange={(e) => {
              const uri = e.target.value;
              setSelectedVoice(uri);
              setPreferredVoiceURI(lang, uri);
              speak(caption, lang, { id: "guide", force: true });
            }}
            className="min-h-[38px] min-w-0 flex-1 truncate rounded-lg border border-[var(--rule)] bg-[var(--surface)] px-2 py-1 text-base text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none sm:min-h-0 sm:text-[11px]"
          >
            {availableVoices.map((v) => (
              <option key={v.voiceURI} value={v.voiceURI}>
                {v.name.replace(/Microsoft\s+/i, "").replace(/\s+Online\s+\(Natural\)/i, " ★")}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
}

export function HeroSection() {
  const { lang } = useApp();
  const isAr = lang === "ar";
  const [avatarError, setAvatarError] = useState(false);

  return (
    <section
      id="top"
      className="wrap relative flex min-h-[calc(100svh-1rem)] flex-col justify-between gap-8 pt-20 pb-10 sm:gap-12 sm:pt-28 sm:pb-16"
    >
      {/* Subtle Ambient Aura */}
      <div
        aria-hidden="true"
        className="hero-aura pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem]"
      />

      {/* Top Split: Identity + Display Statement on Start, Interactive Chrome Avatar beside it on End */}
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center md:gap-10">
        <div className="min-w-0 flex-1 space-y-6">
          <div className="flex flex-wrap items-center gap-4">
            <div className="h-14 w-14 flex-none overflow-hidden rounded-full bg-[var(--wash)] ring-1 ring-[var(--rule)] shadow-xs">
              {!avatarError ? (
                <img
                  src={PROFILE.links.avatar}
                  alt={isAr ? PROFILE.name.ar : PROFILE.name.en}
                  loading="eager"
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="grid h-full w-full place-items-center font-mono text-sm font-bold text-[var(--accent)]">
                  AA
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <p className="text-sm font-semibold text-[var(--ink)]">
                  {isAr ? PROFILE.name.ar : PROFILE.name.en}
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/25 bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
                  <span>{isAr ? "متاح للمشاريع والاستشارات" : "Available for projects"}</span>
                </span>
              </div>
              <p className="mt-1 font-mono text-xs text-[var(--muted)]">
                {isAr ? PROFILE.title.ar : PROFILE.title.en}
                <span aria-hidden="true"> · </span>
                <span dir="ltr">{PROFILE.roleBadge.en}</span>
              </p>
            </div>
          </div>

          <h1 className="max-w-[24ch] text-3xl leading-[1.2] font-bold tracking-tight text-[var(--ink)] sm:text-5xl lg:text-[3.3rem]">
            {isAr ? PROFILE.shortHeroLead.ar : PROFILE.shortHeroLead.en}{" "}
            <span className="mt-2 block font-medium text-[var(--muted)]">
              {isAr ? PROFILE.shortHeroSub.ar : PROFILE.shortHeroSub.en}
            </span>
          </h1>
        </div>

        {/* Interactive Avatar Dock directly beside the personal intro */}
        <HeroBuddyDock isAr={isAr} />
      </div>

      {/* Editorial Core Capabilities Strip (No Pills, Clean Hairlines) */}
      <div className="grid gap-6 border-t border-[var(--rule)] pt-7 sm:grid-cols-3 sm:gap-8">
        {CAPABILITIES.map((cap) => (
          <div key={cap.num} className="space-y-1.5">
            <div className="flex items-baseline gap-2.5">
              <span className="font-mono text-xs font-bold tabular-nums text-[var(--accent)]">
                {cap.num}
              </span>
              <h2 className="text-sm font-semibold text-[var(--ink)]">
                {isAr ? cap.arTitle : cap.enTitle}
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-[var(--muted)]">
              {isAr ? cap.arSub : cap.enSub}
            </p>
          </div>
        ))}
      </div>

      {/* Bottom Split: Bio + Primary Actions on Start, Anchored Record Ledger on End */}
      <div className="grid gap-10 border-t border-[var(--rule)] pt-8 sm:grid-cols-[1fr_auto] sm:items-end sm:gap-12">
        <div className="max-w-[46ch]">
          <p className="text-base font-medium leading-relaxed text-[var(--ink)] sm:text-lg">
            {isAr ? PROFILE.headline.ar : PROFILE.headline.en}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
            {isAr
              ? "متخصص في عزل المستأجرين (Multi-Tenancy)، صلاحيات الوصول (RBAC)، بوابات الدفع الإلكتروني، محركات القيد المزدوج، والربط مع منظومة ZATCA."
              : "Specializing in Multi-Tenancy isolation, fine-grained RBAC, payment gateways, double-entry ledgers, and ZATCA Phase 2 compliance."}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <MagneticMetalLink href="#contact" className="min-h-[44px] w-full sm:w-auto">
              <span>{isAr ? "تواصل معي" : "Contact"}</span>
            </MagneticMetalLink>
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--ink)] sm:min-h-0 sm:justify-start"
            >
              <span>{isAr ? "استعرض الأعمال" : "See the work"}</span>
              <span aria-hidden="true">{isAr ? "←" : "→"}</span>
            </a>
          </div>
        </div>

        {/* The Record: Anchored Tabular Ledger */}
        <dl className="grid w-full min-w-0 grid-cols-[1fr_auto] gap-x-4 gap-y-2.5 rounded-2xl border border-[var(--rule)] bg-[var(--wash)]/75 p-5 text-sm tabular-nums shadow-[0_12px_32px_-20px_rgba(0,0,0,0.12)] sm:w-auto sm:min-w-[18.5rem] sm:self-end sm:gap-x-10 sm:p-6">
          {PROFILE.stats.map((stat) => (
            <div
              key={stat.labelEn}
              className="col-span-2 grid grid-cols-[1fr_auto] items-baseline gap-x-4 border-b border-[var(--rule)]/70 pb-2.5 last:border-b-0 last:pb-0 sm:gap-x-10"
            >
              <dt className="text-[var(--muted)]">{isAr ? stat.labelAr : stat.labelEn}</dt>
              <dd className="text-end font-mono font-bold text-[var(--ink)]">
                <RecordCounter to={stat.num} prefix={stat.prefix} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
