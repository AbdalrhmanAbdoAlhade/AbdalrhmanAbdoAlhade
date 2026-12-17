import { useEffect, useMemo, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Github,
  Globe,
  Linkedin,
  Mail,
  MessageSquareCode,
  Play,
  Search,
  Smartphone,
  Youtube,
} from "lucide-react";
import { useApp } from "@/src/lib/app-context";
import { LAUNCHED_SITES } from "@/src/data/sites";
import { PROFILE } from "@/src/data/profile";
import { BuddySeat } from "@/src/components/motion/BuddySystem";
import { MagneticMetalLink } from "@/src/components/motion/MagneticButton";

type SiteFilter = "all" | "web" | "app";

export function SitesAndContactSection() {
  const { lang } = useApp();
  const isAr = lang === "ar";

  const [siteFilter, setSiteFilter] = useState<SiteFilter>("all");
  const [siteQuery, setSiteQuery] = useState("");
  const [showAllSites, setShowAllSites] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filteredSites = useMemo(() => {
    const q = siteQuery.trim().toLowerCase();
    return LAUNCHED_SITES.filter((site) => {
      const matchFilter =
        siteFilter === "all" || (siteFilter === "app" ? site.isApp : !site.isApp);
      const matchQ =
        !q || site.label.toLowerCase().includes(q) || site.host.toLowerCase().includes(q);
      return matchFilter && matchQ;
    });
  }, [siteFilter, siteQuery]);

  const INITIAL_SITES = 18;
  const visibleSites = showAllSites ? filteredSites : filteredSites.slice(0, INITIAL_SITES);

  return (
    <>
      {/* 06 · 75+ Launched Sites & Mobile Apps Directory */}
      <section id="sites" className="border-t border-[var(--rule)]">
        <div className="wrap moment">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 text-sm font-medium text-[var(--ink)]">
                <span className="font-mono text-xs font-bold tabular-nums text-[var(--accent)]">
                  06
                </span>
                <span aria-hidden="true" className="text-[var(--faint)]">
                  /
                </span>
                <span>{isAr ? "المواقع والتطبيقات المنشورة" : "Launched Ecosystem"}</span>
              </div>
              <h2 className="mt-4 text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
                {LAUNCHED_SITES.length}{" "}
                {isAr ? "منصة وموقعاً وتطبيقاً في الإنتاج" : "Live Websites & Mobile Apps"}
              </h2>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <div className="flex w-full rounded-xl border border-[var(--rule)] bg-[var(--wash)] p-1 sm:inline-flex sm:w-auto">
                {(
                  [
                    { id: "all", label: isAr ? "الكل" : "All", count: LAUNCHED_SITES.length },
                    {
                      id: "web",
                      label: isAr ? "الويب" : "Web",
                      count: LAUNCHED_SITES.filter((s) => !s.isApp).length,
                    },
                    {
                      id: "app",
                      label: isAr ? "التطبيقات" : "Apps",
                      count: LAUNCHED_SITES.filter((s) => s.isApp).length,
                    },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setSiteFilter(tab.id);
                      setShowAllSites(false);
                    }}
                    className={`flex-1 rounded-lg px-2.5 py-2 text-[11px] font-semibold transition-colors whitespace-nowrap sm:flex-none sm:px-3 sm:py-1.5 sm:text-xs ${
                      siteFilter === tab.id
                        ? "bg-[var(--surface)] text-[var(--ink)] shadow-xs"
                        : "text-[var(--muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {tab.label}{" "}
                    <span className="font-mono opacity-65 tabular-nums">({tab.count})</span>
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search className="pointer-events-none absolute start-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted)]" />
                <input
                  type="search"
                  value={siteQuery}
                  onChange={(e) => setSiteQuery(e.target.value)}
                  placeholder={isAr ? "ابحث باسم النطاق..." : "Filter domains..."}
                  className="min-h-[42px] w-full rounded-xl border border-[var(--rule)] bg-[var(--surface)] pe-3 ps-8 text-base text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none sm:min-h-[38px] sm:w-48 sm:text-xs"
                />
              </div>
            </div>
          </div>

          {visibleSites.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-[var(--rule)] p-8 text-center">
              <p className="text-sm text-[var(--muted)]">
                {isAr ? "لا توجد مواقع أو تطبيقات مطابقة لبحثك." : "No matching sites or apps found."}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSiteFilter("all");
                  setSiteQuery("");
                }}
                className="mt-3 rounded-lg border border-[var(--rule)] px-4 py-1.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)]"
              >
                {isAr ? "إعادة ضبط البحث" : "Reset search"}
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {visibleSites.map((site) => (
                <a
                  key={site.url}
                  href={site.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex min-w-0 items-center justify-between gap-3 rounded-xl border border-[var(--rule)] bg-[var(--surface)] px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[var(--wash)] text-[var(--muted)] transition-colors group-hover:bg-[var(--accent-soft)] group-hover:text-[var(--accent)]">
                      {site.isApp ? (
                        <Smartphone className="h-3.5 w-3.5" />
                      ) : (
                        <Globe className="h-3.5 w-3.5" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--accent)]">
                        {site.label}
                      </div>
                      <div dir="ltr" className="truncate font-mono text-[11px] text-[var(--muted)]">
                        {site.isApp ? "Google Play App" : site.host}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
                </a>
              ))}
            </div>
          )}

          {filteredSites.length > INITIAL_SITES && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setShowAllSites((s) => !s)}
                className="rounded-full border border-[var(--rule)] px-5 py-2 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
              >
                {showAllSites
                  ? isAr
                    ? "عرض أقل"
                    : "Show fewer"
                  : isAr
                    ? `عرض جميع المنصات (${filteredSites.length})`
                    : `Show all ${filteredSites.length} sites`}
              </button>
            </div>
          )}

          {/* YouTube Technical Content Banner */}
          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[var(--rule)] bg-[var(--wash)] p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--muted)]">
                <Youtube className="h-4 w-4 text-red-500" />
                <span>{isAr ? "محتوى تقني وهندسي" : "Technical Walkthroughs"}</span>
              </div>
              <h3 className="mt-2 text-lg font-bold text-[var(--ink)] sm:text-xl">
                {isAr
                  ? "شروحات تقنية حول معمارية Laravel و Go والربط مع ZATCA"
                  : "Deep dives on Laravel Multi-Tenancy, Go & ZATCA"}
              </h3>
              <p className="mt-1.5 font-mono text-xs text-[var(--muted)]">
                Laravel Architecture · Multi-Tenant Deep Dive · Go Microservices · ZATCA Integration
              </p>
            </div>
            <a
              href={PROFILE.links.youtube}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-xs font-semibold text-[var(--canvas)] transition-opacity hover:opacity-85 sm:text-sm"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>{isAr ? "زيارة القناة" : "Watch on YouTube"}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 07 · Let's Talk + Editorial Footer */}
      <section id="contact" className="border-t border-[var(--rule)]">
        <div className="wrap pt-[clamp(4.5rem,11vh,8rem)] pb-[clamp(3.5rem,8vh,5rem)]">
          <BuddySeat
            variant="center"
            ar="وصلنا إلى نهاية الجولة! جاهز لهندسة منصتك القادمة وبنائها من الفكرة وحتى الإطلاق."
            en="That's the tour! Ready to engineer your next platform end-to-end."
            className="mb-10"
          />

          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-5xl">
              {isAr ? "لنبنِ منصتك القادمة." : "Let's build your platform."}
            </h2>
            <p className="mx-auto mt-4 max-w-[44ch] text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              {isAr
                ? "استشارات معمارية، وتطوير أنظمة خلفية بـ Laravel و Go، أو بناء منصة SaaS متكاملة من التصميم وحتى النشر السحابي."
                : "Architecture consulting, Laravel & Go backend engineering, or full-stack SaaS builds from schema to deployment."}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              <MagneticMetalLink
                href={PROFILE.links.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="min-h-[44px] w-full sm:min-h-0 sm:w-auto"
              >
                <MessageSquareCode className="h-4 w-4 text-[var(--accent)]" />
                <span>{isAr ? "محادثة واتساب مباشرة" : "Direct WhatsApp"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticMetalLink>

              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-button)] border border-[var(--rule)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] sm:min-h-0"
              >
                <Linkedin className="h-4 w-4 text-[var(--muted)]" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-button)] border border-[var(--rule)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] sm:min-h-0"
              >
                <Github className="h-4 w-4 text-[var(--muted)]" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.links.email}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-button)] border border-[var(--rule)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] sm:min-h-0"
              >
                <Mail className="h-4 w-4 text-[var(--muted)]" />
                <span>{isAr ? "البريد الإلكتروني" : "Email"}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--rule)] py-8 text-xs text-[var(--muted)]">
        <div className="wrap flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div dir="ltr" className="font-mono font-semibold text-[var(--ink)]">
            Abdalrhman<span className="text-[var(--accent)]">.dev</span>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            <a href="#narrative" className="inline-flex min-h-[44px] items-center hover:text-[var(--ink)] sm:min-h-0">
              {isAr ? "الهندسة" : "Engineering"}
            </a>
            <a href="#dial" className="inline-flex min-h-[44px] items-center hover:text-[var(--ink)] sm:min-h-0">
              {isAr ? "القرص" : "Dial"}
            </a>
            <a href="#projects" className="inline-flex min-h-[44px] items-center hover:text-[var(--ink)] sm:min-h-0">
              {isAr ? "المشاريع" : "Work"}
            </a>
            <a href="#skills" className="inline-flex min-h-[44px] items-center hover:text-[var(--ink)] sm:min-h-0">
              {isAr ? "المهارات" : "Stack"}
            </a>
            <a href="#sites" className="inline-flex min-h-[44px] items-center hover:text-[var(--ink)] sm:min-h-0">
              {isAr ? "المواقع" : "Sites"}
            </a>
          </nav>

          <div>
            © {new Date().getFullYear()} {isAr ? PROFILE.name.ar : PROFILE.name.en}
          </div>
        </div>
      </footer>

      {showTopBtn && (
        <button
          type="button"
          onClick={() => {
            const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
          }}
          aria-label={isAr ? "الرجوع للأعلى" : "Back to top"}
          style={{ bottom: "max(1rem, env(safe-area-inset-bottom))" }}
          className="fixed bottom-4 end-4 z-40 grid h-11 w-11 place-items-center rounded-full border border-[var(--rule)] bg-[var(--surface)]/90 text-[var(--ink)] shadow-lg backdrop-blur-md transition-transform hover:-translate-y-0.5 hover:border-[var(--accent)] sm:bottom-5 sm:end-5"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </>
  );
}
