import rawProjectsSnapshot from "@/src/data/rawProjectsFromApi.json";
import { PROFILE } from "@/src/data/profile";

export const API_BASE = PROFILE.apiBaseUrl;

export interface RawProject {
  id: number | string;
  title: string;
  description?: string | null;
  image?: string | null;
  github_link?: string | null;
  live_link?: string | null;
  project_type?: string | null;
  duration?: string | null;
  end_date?: string | null;
  location?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
  image_mockup?: string | null;
  tech_stack?: string[] | null;
  category?: string | null;
  featured?: boolean | null;
}

export type ProjectPlatform = "Web" | "Mobile";

export interface NormalizedProject {
  id: number | string;
  sourceIds: (number | string)[];
  title: string;
  rawTitle: string;
  icon: string;
  description: string;
  shortDescription: string;
  fullDescriptionFormatted: string;
  image: string | null;
  mockupImage: string | null;
  placeholderBg: string;
  githubLink: string | null;
  liveLink: string | null;
  isGooglePlay: boolean;
  platforms: ProjectPlatform[];
  primaryType: string;
  primaryTypeAr: string;
  durationAr: string | null;
  durationEn: string | null;
  endDate: string | null;
  formattedDateAr: string | null;
  formattedDateEn: string | null;
  techStack: string[];
  isFeatured: boolean;
}

const FEATURED_IDS = new Set([12, 17, 21, 7, 13, 15, 31, 32, "12", "17", "21", "7", "13", "15", "31", "32"]);

const TECH_DICTIONARY: { name: string; regex: RegExp }[] = [
  { name: "Laravel", regex: /\b(laravel)\b/i },
  { name: "Go (Golang)", regex: /\b(go|golang)\b/i },
  { name: "React", regex: /\b(react|reactjs)\b/i },
  { name: "TypeScript", regex: /\b(typescript|ts)\b/i },
  { name: "Multi-Tenant", regex: /(multi-tenant|multi-tenancy|متعدد المستأجرين)/i },
  { name: "RBAC & Permissions", regex: /(rbac|صلاحيات|multi-role)/i },
  { name: "ZATCA", regex: /\b(zatca|الفوترة الإلكترونية|e-invoicing)\b/i },
  { name: "Sanctum & Auth", regex: /\b(sanctum|oauth|jwt|otp)\b/i },
  { name: "REST API", regex: /\b(rest|restful|api|apis)\b/i },
  { name: "Docker", regex: /\b(docker|container)\b/i },
  { name: "PostgreSQL", regex: /\b(postgresql|postgres)\b/i },
  { name: "MySQL", regex: /\b(mysql)\b/i },
  { name: "Redis", regex: /\b(redis|cache|queues)\b/i },
  { name: "Firebase", regex: /\b(firebase|fcm)\b/i },
  { name: "Flutter", regex: /\b(flutter|dart)\b/i },
  { name: "Double-Entry Ledger", regex: /(double-entry|قيد مزدوج|قيود اليومية|ledger)/i },
  { name: "EdfaPay / Payment", regex: /(edfapay|دفع إلكتروني|بوابات الدفع|payment)/i },
  { name: "GPS & Maps", regex: /\b(gps|خرائط|geolocation)\b/i },
  { name: "Aramex / Shipping", regex: /(aramex|smsa|naqel|شحن|توصيل)/i },
  { name: "Webhooks", regex: /\b(webhook|webhooks)\b/i },
  { name: "WhatsApp API", regex: /(whatsapp|واتساب)/i },
];

const PLACEHOLDER_GRADIENTS = [
  "from-emerald-950 via-teal-900 to-slate-900",
  "from-slate-900 via-emerald-950 to-zinc-900",
  "from-zinc-900 via-teal-950 to-slate-950",
  "from-slate-900 via-neutral-800 to-slate-950",
];

function normalizeTitleText(title: string): string {
  let out = title.trim().replace(/\s+/g, " ");
  if (/^Durarدرر$/i.test(out)) return "درر (Durar)";
  if (/^gefco\s*:\s*/i.test(out)) {
    out = out.replace(/^gefco\s*:\s*/i, "").trim() + " (GEFCO)";
  }
  if (out === "البوابه") return "البوابة";
  if (/^تطبيق\s+play\s*pro$/i.test(out)) return "تطبيق PlayPro";
  // Ensure clean spacing around colons/dashes when followed directly by Arabic/Latin letters
  out = out.replace(/([A-Za-z0-9]):([\u0600-\u06FF])/g, "$1: $2");
  return out;
}

function splitEmojiTitle(rawTitle: string): { icon: string; cleanTitle: string } {
  const emojiRegex =
    /^([\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F1E6}-\u{1F1FF}\u{1F600}-\u{1F64F}\u{1F680}-\u{1F6FF}\uFE0F]+)\s*(.*)$/u;
  const match = rawTitle.trim().match(emojiRegex);
  if (match && match[1] && match[2]) {
    return { icon: match[1].trim(), cleanTitle: normalizeTitleText(match[2]) };
  }
  const cleanTitle = normalizeTitleText(rawTitle);
  let icon = "💻";
  if (/mobile|app|تطبيق/i.test(cleanTitle)) icon = "📱";
  if (/shop|store|متجر|تجارة/i.test(cleanTitle)) icon = "🛒";
  if (/law|legal|محام/i.test(cleanTitle)) icon = "⚖️";
  if (/jewel|مجوهر|درر|durar/i.test(cleanTitle)) icon = "💎";
  if (/sea|dive|بحر|غوص/i.test(cleanTitle)) icon = "🌊";
  return { icon, cleanTitle };
}

function cleanDescription(rawDesc: string | null | undefined): {
  cleanText: string;
  shortText: string;
  formattedText: string;
} {
  if (!rawDesc || rawDesc === "None" || rawDesc === "null") {
    return { cleanText: "", shortText: "", formattedText: "" };
  }
  let text = rawDesc.replace(/\r\n/g, "\n").trim();

  // Replace raw LaTeX notation often returned by rich-text API editors
  text = text
    .replace(/\$\\rightarrow\$/g, " ← ")
    .replace(/\\rightarrow/g, " ← ")
    .replace(/\$\\text\{([^}]*)\}\s*=\s*\\text\{([^}]*)\}\$/g, "$1 = $2")
    .replace(/\\text\{([^}]*)\}/g, "$1")
    // Strip collapsed Markdown table header artifacts
    .replace(/(?:التصنيف|الميزة|القطاع التشغيلي)\s*(?:الميزات والقدرات البرمجية والتشغيلية|الوصف التشغيلي والبرمجي)/g, "\n")
    // Break glued emoji section headings onto their own lines
    .replace(/([^\n])(✨|👥|🛡️|⚖️|🔔|📊|🔐|📝|📱|🏢|🧾|🔄|📦|🛍️|🚚|💳|🎟️|📣|🔗|💰|📂)/g, "$1\n\n$2")
    // Break inline bullet characters onto new lines
    .replace(/([^\n])\s*•\s*/g, "$1\n• ");

  const plainText = text
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/^#+\s*/gm, "")
    .replace(/^[-*]\s+/gm, "• ")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  let short = plainText.replace(/\n+/g, " ").replace(/\s+/g, " ").trim();
  if (short.length > 155) {
    const sliced = short.slice(0, 155);
    const lastSpace = sliced.lastIndexOf(" ");
    short = (lastSpace > 90 ? sliced.slice(0, lastSpace) : sliced).trim() + "…";
  }

  return { cleanText: plainText, shortText: short, formattedText: text };
}

function formatArabicMonths(n: number): string {
  if (n === 1) return "شهر واحد";
  if (n === 1.5) return "شهر ونصف";
  if (n === 2) return "شهران";
  if (n === 2.5) return "شهران ونصف";
  if (Number.isInteger(n) && n >= 3 && n <= 10) return `${n} أشهر`;
  if (Number.isInteger(n) && n > 10) return `${n} شهراً`;
  return `${n} شهر`;
}

function normalizeDuration(rawDuration: string | null | undefined): {
  ar: string | null;
  en: string | null;
} {
  if (!rawDuration || rawDuration === "None" || rawDuration === "null") {
    return { ar: null, en: null };
  }
  const trimmed = rawDuration.trim();
  if (trimmed === "months" || trimmed === "أشهر" || trimmed === "اشهر") {
    return { ar: null, en: null };
  }
  if (trimmed === "شهر") {
    return { ar: "شهر واحد", en: "1 month" };
  }
  if (/^\d+(?:\.\d+)?$/.test(trimmed)) {
    const n = parseFloat(trimmed);
    return {
      ar: formatArabicMonths(n),
      en: n === 1 ? "1 month" : `${n} months`,
    };
  }
  const monthMatch = trimmed.match(/([\d.]+)\s*(?:months?|اشهر|أشهر|شهر)/i);
  if (monthMatch && monthMatch[1]) {
    const n = parseFloat(monthMatch[1]);
    return {
      ar: formatArabicMonths(n),
      en: n === 1 ? "1 month" : `${n} months`,
    };
  }
  return { ar: trimmed, en: trimmed };
}

function sanitizeLiveLink(url: string | null | undefined): {
  link: string | null;
  isPlayStore: boolean;
} {
  if (!url || url === "None" || url === "null") {
    return { link: null, isPlayStore: false };
  }
  let cleaned = url.trim();
  if (cleaned.includes("play.google.com/store/games") && !cleaned.includes("id=")) {
    return { link: null, isPlayStore: false };
  }
  if (!cleaned.startsWith("http://") && !cleaned.startsWith("https://")) {
    cleaned = `https://${cleaned}`;
  }
  const isPlayStore = cleaned.includes("play.google.com/store/apps/details");
  return { link: cleaned, isPlayStore };
}

function extractTechStack(desc: string, existing?: string[] | null): string[] {
  if (existing && existing.length > 0) return existing;
  const found: string[] = [];
  for (const { name, regex } of TECH_DICTIONARY) {
    if (regex.test(desc)) found.push(name);
  }
  return found;
}

export function normalizeProjects(rawItems: RawProject[]): NormalizedProject[] {
  const map = new Map<string, RawProject[]>();
  for (const item of rawItems) {
    if (!item || typeof item.title !== "string") continue;
    const { cleanTitle } = splitEmojiTitle(item.title);
    const key = cleanTitle.toLowerCase().replace(/\s+/g, " ").trim();
    const list = map.get(key) ?? [];
    list.push(item);
    map.set(key, list);
  }

  const result: NormalizedProject[] = [];
  let index = 0;

  for (const [, group] of map.entries()) {
    const primary =
      group.find((g) => g.end_date && g.image) ?? group.find((g) => g.image) ?? group[0];
    const sourceIds = group.map((g) => g.id);
    const isFeatured = group.some((g) => FEATURED_IDS.has(g.id) || g.featured === true);
    const { icon, cleanTitle } = splitEmojiTitle(primary.title);

    const platformSet = new Set<ProjectPlatform>();
    for (const g of group) {
      const typeStr = (g.project_type || "").toLowerCase();
      if (typeStr.includes("mobile") || typeStr.includes("app") || typeStr.includes("تطبيق")) {
        platformSet.add("Mobile");
      }
      if (
        typeStr.includes("web") ||
        typeStr.includes("ويب") ||
        typeStr.includes("saas") ||
        typeStr.includes("موقع")
      ) {
        platformSet.add("Web");
      }
    }
    if (platformSet.size === 0) platformSet.add("Web");
    const platforms = Array.from(platformSet);

    const bestDescItem = group.reduce((prev, curr) =>
      (curr.description?.length ?? 0) > (prev.description?.length ?? 0) ? curr : prev,
    );
    const { shortText, cleanText, formattedText } = cleanDescription(bestDescItem.description);

    const imgItem = group.find((g) => g.image && g.image !== "None" && g.image !== "null");
    let image: string | null = null;
    if (imgItem?.image) {
      image = imgItem.image.startsWith("http") ? imgItem.image : `${API_BASE}${imgItem.image}`;
    }

    const mockupItem = group.find(
      (g) => g.image_mockup && g.image_mockup !== "None" && g.image_mockup !== "null",
    );
    let mockupImage: string | null = null;
    if (mockupItem?.image_mockup) {
      mockupImage = mockupItem.image_mockup.startsWith("http")
        ? mockupItem.image_mockup
        : `${API_BASE}${mockupItem.image_mockup}`;
    }

    let liveLink: string | null = null;
    let isGooglePlay = false;
    for (const g of group) {
      const sanitized = sanitizeLiveLink(g.live_link);
      if (sanitized.link) {
        liveLink = sanitized.link;
        isGooglePlay = sanitized.isPlayStore;
        break;
      }
    }

    let githubLink: string | null = null;
    for (const g of group) {
      if (
        g.github_link &&
        g.github_link.trim() !== "" &&
        g.github_link !== "None" &&
        g.github_link !== "null"
      ) {
        githubLink = g.github_link.trim();
        if (!githubLink.startsWith("http")) githubLink = `https://${githubLink}`;
        break;
      }
    }

    const dateItem = group.find(
      (g) => g.end_date && g.end_date !== "None" && g.end_date !== "null",
    );
    const endDate = dateItem?.end_date ?? null;
    let formattedDateAr: string | null = null;
    let formattedDateEn: string | null = null;
    if (endDate) {
      try {
        const d = new Date(endDate);
        if (!Number.isNaN(d.getTime())) {
          formattedDateAr = d.toLocaleDateString("ar-EG", { year: "numeric", month: "long" });
          formattedDateEn = d.toLocaleDateString("en-US", { year: "numeric", month: "short" });
        }
      } catch {
        // ignore invalid date
      }
    }

    const durationItem = group.find(
      (g) => g.duration && g.duration !== "None" && g.duration !== "null",
    );
    const { ar: durationAr, en: durationEn } = normalizeDuration(durationItem?.duration);

    const techStack = extractTechStack(cleanText, primary.tech_stack);
    const placeholderBg = PLACEHOLDER_GRADIENTS[index % PLACEHOLDER_GRADIENTS.length];
    index++;

    const primaryTypeAr =
      platforms.includes("Web") && platforms.includes("Mobile")
        ? "ويب وتطبيق جوال"
        : platforms.includes("Mobile")
          ? "تطبيق جوال"
          : "تطبيق ويب";

    result.push({
      id: primary.id,
      sourceIds,
      title: cleanTitle,
      rawTitle: primary.title,
      icon,
      description: cleanText,
      shortDescription: shortText,
      fullDescriptionFormatted: formattedText,
      image,
      mockupImage,
      placeholderBg,
      githubLink,
      liveLink,
      isGooglePlay,
      platforms,
      primaryType: platforms.join(" & "),
      primaryTypeAr,
      durationAr,
      durationEn,
      endDate,
      formattedDateAr,
      formattedDateEn,
      techStack,
      isFeatured,
    });
  }

  result.sort((a, b) => {
    if (a.isFeatured && !b.isFeatured) return -1;
    if (!a.isFeatured && b.isFeatured) return 1;
    if (a.endDate && b.endDate) {
      return new Date(b.endDate).getTime() - new Date(a.endDate).getTime();
    }
    if (a.endDate && !b.endDate) return -1;
    if (!a.endDate && b.endDate) return 1;
    return 0;
  });

  return result;
}

export const SNAPSHOT_PROJECTS: NormalizedProject[] = normalizeProjects(
  rawProjectsSnapshot as RawProject[],
);

export async function fetchLiveProjects(): Promise<NormalizedProject[]> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5500);
    const res = await fetch(`${API_BASE}/api/projects`, {
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    clearTimeout(timeout);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const list: RawProject[] = Array.isArray(data) ? data : (data?.data ?? []);
    const normalized = normalizeProjects(list);
    return normalized.length > 0 ? normalized : SNAPSHOT_PROJECTS;
  } catch {
    return SNAPSHOT_PROJECTS;
  }
}
