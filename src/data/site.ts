import type { Dictionary } from "@/src/i18n/dictionary";

export const SITE_URL = "https://abdalrhman-abdo-alhade.vercel.app";
const API_MEDIA = "https://api.zh-innovation.tech/storage/projects/images";

export const LINKS = {
  github: "https://github.com/AbdalrhmanAbdoAlhade",
  linkedin: "https://www.linkedin.com/in/abdalrhman-abdalnabe/",
  youtube: "https://youtube.com/@AbdalrhmanAbdo", // TODO: confirm channel handle
  whatsapp: "https://wa.me/201023402756",
  email: "contact@zh-innovation.tech",
  cv: "/cv/Abdalrhman-Abdo-CV.pdf", // TODO: add the PDF at public/cv/Abdalrhman-Abdo-CV.pdf
  avatar: "https://avatars.githubusercontent.com/u/161177575?v=4",
} as const;

export type CaseStudyId = keyof Dictionary["work"]["items"];

export interface CaseStudyMeta {
  id: CaseStudyId;
  stack: string[];
  image: string | null; // null renders a labelled placeholder — TODO: add screenshot/diagram
  liveUrl: string | null;
}

export const CASE_STUDIES: CaseStudyMeta[] = [
  {
    id: "zatca",
    stack: ["Laravel", "MySQL", "Redis", "Queues", "ZATCA API", "UBL 2.1"],
    image: `${API_MEDIA}/AW8P5i9zTxNpGgGg1vsKKQdPbq1hPEPwe3IwyGBU.jpg`,
    liveUrl: "https://billpro-sa.com/",
  },
  {
    id: "rouqy",
    stack: ["Laravel", "React", "MySQL", "EdfaPay", "Webhooks"],
    image: `${API_MEDIA}/ZTnPSlUTiWfV7FvgvyQqAIStCn8cqJmFPUdGlUWv.png`,
    liveUrl: "https://durar.rouqy-jewellery.com/",
  },
  {
    id: "traway",
    stack: ["Laravel", "Go", "Redis", "Supplier APIs", "Payments"],
    image: null,
    liveUrl: null, // TODO: add Traway URL
  },
  {
    id: "academy",
    stack: ["Laravel", "React", "TypeScript", "RBAC", "Multi-tenancy"],
    image: `${API_MEDIA}/qeAbXExN5Sam0x1PdksQFCOFKFttw9yUwnrqYkzp.png`,
    liveUrl: "https://alimny.zh-innovation.tech/",
  },
  {
    id: "lawyers",
    stack: ["Laravel", "MySQL", "RBAC", "Multi-tenancy", "Scheduler"],
    image: `${API_MEDIA}/45sAmmY65w6cfCoujrBlnCIhFebDfQGOydLvdM2X.png`,
    liveUrl: "https://zh-innovation.tech/",
  },
  {
    id: "zala3ba",
    stack: ["Laravel", "WebSockets", "Broadcasting", "Flutter API"],
    image: `${API_MEDIA}/6ll3Ay2SGXLbrmy55DLeGF01sCEBF7UtY7BlnKz9.png`,
    liveUrl: "https://play.google.com/store/apps/details?id=com.zala3ba.zala3baapp",
  },
  {
    id: "marine",
    stack: ["Laravel", "MySQL", "Payments", "Mobile API"],
    image: `${API_MEDIA}/pf5xYbSXBdPARWQWuxZk8zuTPR4qsI8FQx51A6FR.png`,
    liveUrl: "https://play.google.com/store/apps/details?id=umq.app.umq",
  },
  {
    id: "erth",
    stack: ["Laravel", "MySQL", "SEO"],
    image: `${API_MEDIA}/jySkdNsiKxx48jbBoTq1JqZdHteRD8J7njRtTBE9.png`,
    liveUrl: "https://erth-alsham.com/",
  },
];

/* Logos come from Simple Icons and are rendered as CSS masks (theme-colored). */
export const TECH: { name: string; slug: string | null }[] = [
  { name: "Laravel", slug: "laravel" },
  { name: "PHP", slug: "php" },
  { name: "Go", slug: "go" },
  { name: "React", slug: "react" },
  { name: "TypeScript", slug: "typescript" },
  { name: "MySQL", slug: "mysql" },
  { name: "Redis", slug: "redis" },
  { name: "Docker", slug: "docker" },
  { name: "Linux", slug: "linux" },
  { name: "WebSockets", slug: "socketdotio" },
  { name: "Nginx", slug: "nginx" },
  { name: "ZATCA", slug: null },
  { name: "Payment gateways", slug: null },
];

/* TODO: paste real YouTube video IDs (the part after watch?v=). Order matches dictionary content.videos. */
export const VIDEO_IDS: (string | null)[] = [null, null, null];

export interface Testimonial {
  quote: { ar: string; en: string };
  name: string;
  role: { ar: string; en: string };
  isPlaceholder: boolean;
}

/*
  TODO: replace with real recommendations (e.g. copied from LinkedIn with permission)
  and set isPlaceholder: false. Placeholder entries are hidden in production builds.
*/
export const TESTIMONIALS: Testimonial[] = [
  {
    quote: {
      ar: "نص توصية مؤقت — استبدله بتوصية حقيقية من عميل.",
      en: "Placeholder recommendation — replace with a real quote from a client.",
    },
    name: "Client Name",
    role: { ar: "المنصب، الشركة", en: "Role, Company" },
    isPlaceholder: true,
  },
  {
    quote: {
      ar: "نص توصية مؤقت — استبدله بتوصية من زميل أو مدير تقني.",
      en: "Placeholder recommendation — replace with a quote from a colleague or CTO.",
    },
    name: "Colleague Name",
    role: { ar: "المنصب، الشركة", en: "Role, Company" },
    isPlaceholder: true,
  },
  {
    quote: {
      ar: "نص توصية مؤقت — استبدله بتوصية من شريك مشروع.",
      en: "Placeholder recommendation — replace with a quote from a project partner.",
    },
    name: "Partner Name",
    role: { ar: "المنصب، الشركة", en: "Role, Company" },
    isPlaceholder: true,
  },
];

/*
  Pre-recorded narration clips, one per section, per language.
  TODO: record (or generate with a human-sounding TTS) and place files at
  public/audio/{ar|en}/{section}.mp3, then list the section ids here.
  The narration toggle stays hidden until at least one clip is listed.
*/
export const NARRATION_SECTIONS: string[] = [];
