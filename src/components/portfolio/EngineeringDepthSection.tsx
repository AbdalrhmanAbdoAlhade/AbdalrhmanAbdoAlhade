import { useState } from "react";
import {
  Bell,
  Building2,
  Check,
  Code2,
  Compass,
  Copy,
  Cpu,
  CreditCard,
  Database,
  FileText,
  Layers,
  MapPin,
  MessageSquare,
  Rocket,
  Server,
  ShieldCheck,
  Smartphone,
  Truck,
  Wallet,
} from "lucide-react";
import { useApp } from "@/src/lib/app-context";
import { LANGUAGE_SKILLS, SUPPORTING_TOOLS } from "@/src/data/skills";
import { ARCHITECTURE_PILLARS, INTEGRATIONS } from "@/src/data/architecture";
import { WORKFLOW_STEPS } from "@/src/data/workflow";
import { MILESTONES } from "@/src/data/timeline";
import { ScrollMotionText } from "@/src/components/motion/ScrollMotionText";
import { BuddySeat } from "@/src/components/motion/BuddySystem";

const MARQUEE_ITEMS = [
  "PHP 8+ / Laravel",
  "Go (Golang)",
  "TypeScript",
  "React",
  "Multi-Tenancy",
  "RBAC Security",
  "ZATCA Phase 2",
  "Double-Entry Ledger",
  "PostgreSQL",
  "Redis Queues",
  "Docker & CI/CD",
  "REST & Webhooks",
];

const PILLAR_ICONS = {
  Building2,
  ShieldCheck,
  Smartphone,
  Wallet,
};

const INTEGRATION_ICONS = {
  CreditCard,
  Truck,
  FileText,
  Bell,
  MessageSquare,
  MapPin,
};

const WORKFLOW_ICONS = {
  Compass,
  Cpu,
  Code2,
  Rocket,
};

export function EngineeringDepthSection() {
  const { lang } = useApp();
  const isAr = lang === "ar";

  const [selectedLangId, setSelectedLangId] = useState<string>("php");
  const [infraTab, setInfraTab] = useState<"data" | "architecture" | "devops">("data");
  const [activePillarId, setActivePillarId] = useState<string>(ARCHITECTURE_PILLARS[0].id);
  const [copiedCode, setCopiedCode] = useState(false);

  const activePillar =
    ARCHITECTURE_PILLARS.find((p) => p.id === activePillarId) ?? ARCHITECTURE_PILLARS[0];

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(activePillar.code);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <>
      {/* Subtle Typographic Stack Ribbon */}
      <div
        dir="ltr"
        aria-hidden="true"
        className="overflow-hidden border-y border-[var(--rule)] bg-[var(--wash)] py-3.5"
      >
        <div className="animate-marquee-track flex items-center gap-8 font-mono text-xs text-[var(--muted)]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-[var(--faint)]">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* 04 · Technical Arsenal & System Architecture */}
      <section id="skills" className="wrap moment">
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 text-sm font-medium text-[var(--ink)]">
            <span className="font-mono text-xs font-bold tabular-nums text-[var(--accent)]">
              04
            </span>
            <span aria-hidden="true" className="text-[var(--faint)]">
              /
            </span>
            <span>{isAr ? "المهارات والبنية المعمارية" : "Tech Stack & Architecture"}</span>
          </div>

          <ScrollMotionText
            as="h2"
            className="mt-8 max-w-[34ch] text-2xl font-semibold tracking-tight sm:text-3xl"
            text={
              isAr
                ? "منظومتا PHP/Laravel و Go في صميم الأنظمة الخلفية، متكاملتان مع TypeScript و React."
                : "PHP/Laravel and Go at the core of backend architecture, paired with TypeScript and React."
            }
            mutedTail={
              isAr
                ? "هندسة معيارية محكمة لعزل المستأجرين، وإدارة الصلاحيات، والعمليات المالية المتوازنة."
                : "Modular engineering built for strict tenant isolation, security, and balanced ledgers."
            }
          />
        </div>

        {/* Languages & Frameworks Grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {LANGUAGE_SKILLS.map((langItem) => {
            const isFocused = selectedLangId === langItem.id;
            return (
              <div
                key={langItem.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedLangId(langItem.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedLangId(langItem.id);
                  }
                }}
                className={`cursor-pointer rounded-2xl border p-6 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                  isFocused
                    ? "border-[var(--accent)] bg-[var(--surface)] shadow-[0_14px_34px_-22px_rgba(16,185,129,0.35)]"
                    : "border-[var(--rule)] bg-[var(--surface)] hover:border-[var(--muted)]"
                }`}
              >
                <div className="flex items-baseline justify-between gap-4 border-b border-[var(--rule)] pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold text-[var(--ink)]">{langItem.name}</h3>
                      {langItem.isPrimarySpecialization && (
                        <span className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent)]">
                          {isAr ? "تخصص أساسي" : "Core"}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-[var(--muted)]">
                      {isAr ? langItem.badgeAr : langItem.badgeEn}
                    </p>
                  </div>
                  <span dir="ltr" className="font-mono text-sm font-bold text-[var(--accent)]">
                    {langItem.code}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                  {isAr ? langItem.summaryAr : langItem.summaryEn}
                </p>

                <div className="mt-5 space-y-2.5">
                  {langItem.frameworks.map((fw) => (
                    <div
                      key={fw.name}
                      className="flex flex-col gap-0.5 border-t border-[var(--rule)]/60 pt-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                    >
                      <span dir="ltr" className="font-mono text-xs font-semibold text-[var(--ink)] shrink-0">
                        {fw.name}
                      </span>
                      <span className="text-xs text-[var(--muted)]">
                        {isAr ? fw.tooltipAr : fw.tooltipEn}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Supporting Infrastructure Segmented Layers */}
        <div className="mt-10 rounded-2xl border border-[var(--rule)] bg-[var(--wash)] p-5 sm:p-7">
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--rule)] pb-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-base font-semibold text-[var(--ink)]">
                {isAr ? "البنية التحتية وقواعد البيانات والأمان" : "Databases, Architecture & DevOps"}
              </h3>
              <p className="mt-0.5 text-xs text-[var(--muted)]">
                {isAr ? "مرتبة حسب الطبقة الهندسية في الإنتاج" : "Organized by production layer"}
              </p>
            </div>

            <div className="no-scrollbar flex w-full overflow-x-auto rounded-xl border border-[var(--rule)] bg-[var(--surface)] p-1 sm:inline-flex sm:w-auto">
              {(
                [
                  { id: "data", icon: Database, ar: "قواعد البيانات", en: "Databases" },
                  { id: "architecture", icon: Layers, ar: "المعمارية", en: "Architecture" },
                  { id: "devops", icon: Server, ar: "DevOps", en: "DevOps" },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = infraTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setInfraTab(tab.id)}
                    className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-[11px] font-semibold whitespace-nowrap transition-colors sm:flex-none sm:px-3.5 sm:py-1.5 sm:text-xs ${
                      active
                        ? "bg-[var(--ink)] text-[var(--canvas)]"
                        : "text-[var(--muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span>{isAr ? tab.ar : tab.en}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SUPPORTING_TOOLS.filter((tool) => tool.group === infraTab).map((tool) => (
              <div key={tool.name} className="rounded-xl border border-[var(--rule)] bg-[var(--surface)] p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <span dir="ltr" className="font-mono text-sm font-semibold text-[var(--ink)]">
                    {tool.name}
                  </span>
                  <span className="text-xs text-[var(--muted)]">
                    {isAr ? tool.categoryAr : tool.categoryEn}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                  {isAr ? tool.tooltipAr : tool.tooltipEn}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive System Architecture Code Blueprint */}
        <div id="architecture" className="mt-16 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="min-w-0">
            <h3 className="text-xl font-bold tracking-tight text-[var(--ink)] sm:text-2xl">
              {isAr ? "المعمارية التقنية والتصميم الهيكلي" : "System Architecture Blueprints"}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              {isAr
                ? "نماذج هندسية حقيقية مطبقة في الإنتاج لعزل البيانات، التحكم بالصلاحيات، والتسويات المالية."
                : "Production architectural patterns implemented for tenant isolation, access policies, and financial ledgers."}
            </p>

            <div className="mt-6 space-y-2.5">
              {ARCHITECTURE_PILLARS.map((pillar) => {
                const Icon = PILLAR_ICONS[pillar.icon];
                const isSelected = pillar.id === activePillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActivePillarId(pillar.id)}
                    className={`flex w-full items-start gap-3.5 rounded-2xl border p-4 text-start transition-colors ${
                      isSelected
                        ? "border-[var(--accent)] bg-[var(--surface)]"
                        : "border-[var(--rule)] bg-transparent hover:bg-[var(--wash)]"
                    }`}
                  >
                    <div
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${
                        isSelected
                          ? "bg-[var(--accent)] text-white"
                          : "bg-[var(--chip)] text-[var(--muted)]"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-[var(--ink)]">
                        {isAr ? pillar.titleAr : pillar.titleEn}
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--muted)]">
                        {isAr ? pillar.descAr : pillar.descEn}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dual-Theme Terminal / Code Inspector */}
          <div className="min-w-0 overflow-hidden rounded-2xl border border-[var(--rule)] bg-[#FAF8F3] text-[#181917] shadow-[0_20px_50px_-22px_rgba(24,25,23,0.14)] dark:border-white/10 dark:bg-[#080C12] dark:text-slate-100 dark:shadow-2xl">
            <div
              dir="ltr"
              className="flex items-center justify-between gap-2 border-b border-black/[0.07] bg-[#E9E5DC] px-3 py-2.5 sm:px-4 sm:py-3 dark:border-white/10 dark:bg-[#0D131D]"
            >
              <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57] ring-1 ring-black/10" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E] ring-1 ring-black/10" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28C840] ring-1 ring-black/10" />
                </div>
                <div className="flex min-w-0 items-center gap-2 font-mono text-xs text-[#6C6C67] dark:text-slate-400">
                  <span className="shrink-0 font-semibold text-[#059669] dark:text-emerald-400">
                    {activePillar.language}
                  </span>
                  <span className="shrink-0">·</span>
                  <span className="truncate">{activePillar.tag}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border border-black/10 bg-white/80 px-2.5 py-1.5 font-mono text-[11px] font-medium text-[#161615] transition-colors hover:border-[#059669] hover:text-[#059669] sm:min-h-0 sm:py-1 dark:border-white/15 dark:bg-white/5 dark:text-slate-300 dark:hover:border-emerald-400 dark:hover:text-emerald-300"
              >
                {copiedCode ? (
                  <Check className="h-3 w-3 text-[#059669] dark:text-emerald-400" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
                <span>{copiedCode ? (isAr ? "تم النسخ" : "Copied") : isAr ? "نسخ" : "Copy"}</span>
              </button>
            </div>
            <pre
              key={activePillar.id}
              dir="ltr"
              className="animate-fade-soft overflow-x-auto p-4 font-mono text-[11px] leading-relaxed text-[#1E293B] sm:p-5 sm:text-xs dark:text-slate-200"
            >
              <code>{activePillar.code}</code>
            </pre>
            {activePillar.roles && (
              <div className="flex flex-wrap items-center gap-2 border-t border-black/[0.07] bg-[#E9E5DC]/65 px-5 py-3 text-xs text-[#595B55] dark:border-white/10 dark:bg-white/[0.02] dark:text-slate-400">
                <span className="font-mono font-semibold text-[#047857] dark:text-emerald-400">
                  {isAr ? "أدوار النظام:" : "RBAC Personas:"}
                </span>
                {activePillar.roles.map((role) => (
                  <span
                    key={role}
                    className="rounded-md border border-black/10 bg-[#FAF8F3]/85 px-2 py-0.5 text-[11px] font-medium text-[#181917] dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                  >
                    {role}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Real Production Integrations */}
        <div className="mt-14 border-t border-[var(--rule)] pt-10">
          <h3 className="text-sm font-semibold text-[var(--ink)]">
            {isAr ? "التكاملات والربط الخارجي في الإنتاج" : "Production Third-Party Integrations"}
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INTEGRATIONS.map((item) => {
              const Icon = INTEGRATION_ICONS[item.icon];
              return (
                <div
                  key={item.nameEn}
                  className="flex min-w-0 items-center gap-3.5 rounded-xl border border-[var(--rule)] bg-[var(--surface)] px-4 py-3.5"
                >
                  <Icon className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-[var(--ink)]">
                      {isAr ? item.nameAr : item.nameEn}
                    </div>
                    <div className="text-xs text-[var(--muted)]">
                      {isAr ? item.categoryAr : item.categoryEn}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 05 · Engineering Workflow & 2024-2026 Timeline */}
      <section id="timeline" className="border-t border-[var(--rule)]">
        <div className="wrap moment">
          <div className="flex flex-col items-center text-center">
            <BuddySeat
              variant="center"
              ar="من التحليل والتصميم المعماري وحتى الإطلاق — كل مرحلة موثّقة ومختبرة بعناية."
              en="From discovery and system design to zero-downtime deployment."
              className="mb-8"
            />

            <div className="inline-flex items-center gap-2 text-sm font-medium text-[var(--ink)]">
              <span className="font-mono text-xs font-bold tabular-nums text-[var(--accent)]">
                05
              </span>
              <span aria-hidden="true" className="text-[var(--faint)]">
                /
              </span>
              <span>{isAr ? "منهجية العمل ومحطات الخبرة" : "Workflow & Journey"}</span>
            </div>
          </div>

          {/* 4-Stage Workflow */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((w) => {
              const Icon = WORKFLOW_ICONS[w.icon];
              return (
                <div
                  key={w.step}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--rule)] bg-[var(--surface)] p-5"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-[var(--rule)] pb-3">
                      <span className="font-mono text-lg font-bold tabular-nums text-[var(--accent)]">
                        {w.step}
                      </span>
                      <Icon className="h-4 w-4 text-[var(--muted)]" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-[var(--ink)]">
                      {isAr ? w.titleAr : w.titleEn}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                      {isAr ? w.descAr : w.descEn}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-1.5 border-t border-[var(--rule)] pt-3 text-xs text-[var(--ink)]">
                    {(isAr ? w.deliverablesAr : w.deliverablesEn).map((d) => (
                      <li key={d} className="flex items-baseline gap-2">
                        <span className="text-[var(--accent)]">·</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* 2024 - 2026 Timeline */}
          <div className="mt-16 border-t border-[var(--rule)] pt-14">
            <h3 className="text-lg font-semibold text-[var(--ink)] sm:text-xl">
              {isAr ? "محطات الهندسة والإنجاز (2024 — 2026)" : "Engineering Milestones (2024 — 2026)"}
            </h3>

            <div className="mt-8 space-y-8">
              {MILESTONES.map((m) => (
                <div
                  key={m.year}
                  className="grid gap-4 border-b border-[var(--rule)] pb-8 last:border-b-0 md:grid-cols-[12rem_1fr]"
                >
                  <div>
                    <div className="font-mono text-2xl font-bold tabular-nums text-[var(--ink)]">
                      {m.year}
                    </div>
                    <div className="mt-1 text-xs text-[var(--muted)]">
                      {isAr ? m.periodAr : m.periodEn}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-base font-bold text-[var(--ink)] sm:text-lg">
                      {isAr ? m.titleAr : m.titleEn}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                      {isAr ? m.descriptionAr : m.descriptionEn}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                      <span className="font-semibold text-[var(--ink)]">
                        {isAr ? "المنصات:" : "Platforms:"}
                      </span>
                      <span className="text-[var(--accent)] font-medium">
                        {m.projects.join(" · ")}
                      </span>
                      <span aria-hidden="true" className="text-[var(--faint)]">
                        |
                      </span>
                      <span dir="ltr" className="font-mono text-[var(--muted)]">
                        {m.tech.join(" · ")}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
