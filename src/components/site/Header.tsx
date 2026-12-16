import { useEffect, useState } from "react";
import { Menu, Moon, Sun, Volume2, VolumeX, X } from "lucide-react";
import { useApp } from "@/src/lib/app-context";
import { useNarration } from "@/src/lib/narration";
import { track } from "@/src/lib/analytics";
import { MagneticLink } from "@/src/components/ui/MagneticLink";
import { cn } from "@/src/lib/utils";

const NAV = ["work", "services", "process", "content", "contact"] as const;

export function Header() {
  const { d, toggleLang, theme, toggleTheme } = useApp();
  const narration = useNarration();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const iconBtn =
    "inline-flex size-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-accent-soft";

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-colors duration-300",
        scrolled || open ? "glass border-rule" : "border-transparent",
      )}
    >
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2 font-mono text-sm font-medium text-ink">
          <span className="inline-flex size-8 items-center justify-center rounded-lg bg-accent text-xs font-bold text-accent-ink">
            AA
          </span>
          <span className="hidden sm:inline">abdalrhman.dev</span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((key) => (
              <li key={key}>
                <a
                  href={`#${key}`}
                  className="rounded-full px-4 py-2 text-sm text-muted transition-colors hover:text-ink"
                >
                  {d.nav[key]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          {narration.available && (
            <button
              type="button"
              onClick={narration.toggle}
              aria-pressed={narration.enabled}
              aria-label={narration.enabled ? d.narration.on : d.narration.off}
              title={narration.enabled ? d.narration.on : d.narration.off}
              className={iconBtn}
            >
              {narration.enabled ? <Volume2 className="size-5" aria-hidden /> : <VolumeX className="size-5" aria-hidden />}
            </button>
          )}
          <button
            type="button"
            onClick={toggleLang}
            aria-label={d.a11y.langSwitch}
            className={cn(iconBtn, "font-mono text-sm font-semibold")}
          >
            {d.nav.langShort}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? d.a11y.themeToLight : d.a11y.themeToDark}
            className={iconBtn}
          >
            {theme === "dark" ? <Sun className="size-5" aria-hidden /> : <Moon className="size-5" aria-hidden />}
          </button>
          <MagneticLink
            href="#contact"
            onClick={() => track("cta_click", { location: "header" })}
            className="ms-2 hidden min-h-10 px-5 sm:inline-flex"
          >
            {d.nav.hire}
          </MagneticLink>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? d.a11y.menuClose : d.a11y.menuOpen}
            className={cn(iconBtn, "lg:hidden")}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="wrap border-t border-rule pb-6 pt-2 lg:hidden">
          <ul className="flex flex-col">
            {NAV.map((key) => (
              <li key={key}>
                <a
                  href={`#${key}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-2 py-3 text-base text-ink hover:bg-accent-soft"
                >
                  {d.nav[key]}
                </a>
              </li>
            ))}
          </ul>
          <MagneticLink
            href="#contact"
            magnetic={false}
            onClick={() => {
              setOpen(false);
              track("cta_click", { location: "mobile_nav" });
            }}
            className="mt-3 w-full sm:hidden"
          >
            {d.nav.hire}
          </MagneticLink>
        </nav>
      )}
    </header>
  );
}
