import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { dictionary, type Dictionary } from "@/src/i18n/dictionary";

export type Lang = "ar" | "en";
export type Theme = "light" | "dark";

interface AppContextValue {
  lang: Lang;
  dir: "rtl" | "ltr";
  d: Dictionary;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  theme: Theme;
  toggleTheme: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function readStored<T extends string>(key: string, allowed: readonly T[]): T | null {
  try {
    const value = localStorage.getItem(key);
    return value && (allowed as readonly string[]).includes(value) ? (value as T) : null;
  } catch {
    return null;
  }
}

function initialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (fromUrl === "en" || fromUrl === "ar") return fromUrl;
  return readStored<Lang>("portfolio_lang", ["ar", "en"]) ?? "ar";
}

function initialTheme(): Theme {
  return readStored<Theme>("portfolio_theme", ["light", "dark"]) ?? "dark";
}

function setMeta(selector: string, content: string) {
  document.querySelector<HTMLMetaElement>(selector)?.setAttribute("content", content);
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const [theme, setTheme] = useState<Theme>(initialTheme);
  const d = dictionary[lang];

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = d.meta.title;
    setMeta('meta[name="description"]', d.meta.description);
    setMeta('meta[property="og:title"]', d.meta.title);
    setMeta('meta[property="og:description"]', d.meta.description);
    setMeta('meta[property="og:locale"]', lang === "ar" ? "ar_SA" : "en_US");
    setMeta('meta[name="twitter:title"]', d.meta.title);
    setMeta('meta[name="twitter:description"]', d.meta.description);

    const url = new URL(window.location.href);
    if (lang === "en") url.searchParams.set("lang", "en");
    else url.searchParams.delete("lang");
    window.history.replaceState(null, "", url);

    try {
      localStorage.setItem("portfolio_lang", lang);
    } catch {
      // storage can be unavailable in private mode
    }
  }, [lang, d]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    setMeta('meta[name="theme-color"]', theme === "dark" ? "#0a0f1a" : "#f5f5f2");
    try {
      localStorage.setItem("portfolio_theme", theme);
    } catch {
      // storage can be unavailable in private mode
    }
  }, [theme]);

  const setLang = useCallback((l: Lang) => setLangState(l), []);
  const toggleLang = useCallback(() => setLangState((p) => (p === "ar" ? "en" : "ar")), []);
  const toggleTheme = useCallback(() => setTheme((p) => (p === "light" ? "dark" : "light")), []);

  const value = useMemo<AppContextValue>(
    () => ({ lang, dir: lang === "ar" ? "rtl" : "ltr", d, setLang, toggleLang, theme, toggleTheme }),
    [lang, d, setLang, toggleLang, theme, toggleTheme],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
