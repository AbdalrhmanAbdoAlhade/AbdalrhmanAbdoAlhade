export interface Milestone {
  year: string;
  periodAr: string;
  periodEn: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  projects: string[];
  tech: string[];
}

export const MILESTONES: Milestone[] = [
  {
    year: "2026",
    periodAr: "الحاضر · أنظمة SaaS والمؤسسات الكبرى",
    periodEn: "Current · Enterprise & Multi-Tenant SaaS",
    titleAr: "هندسة أنظمة Multi-Tenant والربط المالي مع ZATCA",
    titleEn: "Engineering Multi-Tenant SaaS & ZATCA Integration",
    descriptionAr:
      "تطوير منصات مؤسسية متقدمة مثل BillPro SA ونظام إدارة مكاتب المحاماة Lawyers SaaS ERP، مع تطبيق عزل تام للبيانات لكل مستأجر، وبناء محرك القيود المزدوجة والتسويات المالية (Payouts)، والربط مع هيئة الزكاة والضريبة والجمارك (ZATCA).",
    descriptionEn:
      "Architecting enterprise-scale platforms including BillPro SA and Lawyers SaaS ERP. Implemented complete tenant isolation, double-entry balanced ledger engines, automated payout calculations, and ZATCA Phase 2 compliance.",
    projects: ["BillPro SA", "Lawyers SaaS ERP", "Jewelry Souqna SA", "Asas Al-Jawhara"],
    tech: ["Laravel", "Go", "Multi-Tenancy", "ZATCA", "RBAC", "Docker"],
  },
  {
    year: "2025",
    periodAr: "2025 · منصات التوصيل والتجارة والتطبيقات الحية",
    periodEn: "2025 · Live Delivery Platforms & On-Demand Ecosystems",
    titleAr: "أنظمة متعددة المتاجر وواجهات REST APIs للجوال",
    titleEn: "Multi-Vendor Systems & Production Mobile APIs",
    descriptionAr:
      "بناء الأنظمة الخلفية وواجهات الـ APIs لمنصات حية تخدم آلاف المستخدمين والرحلات: منصة سوقنا SOUQNA SA، ومنصة أُمَق UMQ للرياضات البحرية، وتطبيق فاز FAZ للسياحة، وتسواق QuickCart للتوصيل، مع دعم التتبع الجغرافي الحي (GPS) والإشعارات اللحظية والمحافظ الرقمية.",
    descriptionEn:
      "Built high-throughput production backends and APIs serving thousands of active users: Souqna SA marketplace, UMQ Marine Sports platform, FAZ Travel ecosystem, and QuickCart Taswaq delivery. Integrated GPS geolocation, Firebase FCM, and digital wallets.",
    projects: ["Souqna SA", "UMQ Maritime App", "FAZ Travel", "QuickCart Taswaq", "PlayPro"],
    tech: ["Laravel", "REST APIs", "Firebase FCM", "GPS / Maps", "EdfaPay", "Sanctum"],
  },
  {
    year: "2024",
    periodAr: "2024 · التوسع في قواعد البيانات والخدمات السحابية",
    periodEn: "2024 · Database Optimization & Scalable Services",
    titleAr: "بناء منصات الويب والمشاريع الخدمية والخيرية",
    titleEn: "Scalable Web Platforms & Community Applications",
    descriptionAr:
      "تصميم وإطلاق مشاريع رقمية واسعة شملت AST Oman، وتطبيق خيرات لتوزيع التبرعات المائية والغذائية عبر الخرائط، وتطبيق البوابة، مع التركيز على تحسين أداء استعلامات SQL وقواعد البيانات والتكامل مع بوابات الدفع وشركات الشحن.",
    descriptionEn:
      "Designed and launched scalable digital platforms including AST Oman, Khayrat donation logistics app, and Al-Bawaba. Focused on SQL query optimization, robust caching layers, and external payment/shipping integrations.",
    projects: ["AST Oman", "Khayrat App", "Al-Bawaba"],
    tech: ["PHP", "MySQL", "PostgreSQL", "Redis", "REST APIs"],
  },
];

export interface GitHubRepoHighlight {
  name: string;
  language: string;
  descriptionAr: string;
  descriptionEn: string;
  url: string;
  liveUrl?: string;
}

export const GITHUB_HIGHLIGHTS: GitHubRepoHighlight[] = [
  {
    name: "ZH-Zephyr",
    language: "PHP",
    descriptionAr: "إطار عمل MVC خفيف وعالي الأداء بلغة PHP نقية بدون أي اعتماديات، مخصص للاستضافة المشتركة وواجهات REST APIs.",
    descriptionEn: "High-performance, zero-dependency pure PHP MVC micro-framework built for shared hosting and REST APIs.",
    url: "https://github.com/AbdalrhmanAbdoAlhade/ZH-Zephyr",
  },
  {
    name: "Durar-app",
    language: "PHP",
    descriptionAr: "Laravel REST API لمتجر المجوهرات والأحجار الكريمة والنيازك مع مزادات مباشرة، EdfaPay، وإشعارات Firebase.",
    descriptionEn: "Laravel REST API for a jewelry & gemstones marketplace with live auctions, EdfaPay checkout, and Firebase FCM.",
    url: "https://github.com/AbdalrhmanAbdoAlhade/Durar-app",
  },
  {
    name: "Subscription-Lifecycle-Engine-app",
    language: "Laravel 12",
    descriptionAr: "محرك متكامل لإدارة دورة حياة الاشتراكات لمنصات SaaS مع فصل كامل بين صلاحيات المستخدم والإدارة وحالات الدفع.",
    descriptionEn: "Laravel 12 subscription lifecycle backend handling plan discovery, renewals, role separation, and payment state transitions.",
    url: "https://github.com/AbdalrhmanAbdoAlhade/Subscription-Lifecycle-Engine-app",
  },
  {
    name: "QuickCart-app",
    language: "PHP",
    descriptionAr: "API جاهز للإنتاج لتطبيق توصيل متعدد المتاجر يدعم 4 أدوار مستخدمين، إدارة الطلبات، الكوبونات، والإشعارات اللحظية.",
    descriptionEn: "Production-ready multi-vendor delivery API supporting 4 user roles, granular access control, coupons, and real-time notifications.",
    url: "https://github.com/AbdalrhmanAbdoAlhade/QuickCart-app",
  },
  {
    name: "WhatsApp-ProSaaS",
    language: "TypeScript",
    descriptionAr: "منصة SaaS متكاملة لأتمتة وإدارة محادثات الواتساب بدعم كامل للغتين العربية والإنجليزية.",
    descriptionEn: "Full-stack bilingual WhatsApp automation SaaS platform built with TypeScript and modern dashboard workflows.",
    url: "https://github.com/AbdalrhmanAbdoAlhade/WhatsApp-ProSaaS",
  },
  {
    name: "Optivize",
    language: "TypeScript",
    descriptionAr: "واجهة عرض احترافية لأنظمة تخطيط موارد المؤسسات (ERP) المصممة لمختلف القطاعات المهنية.",
    descriptionEn: "High-performance web interface showcasing Enterprise Resource Planning (ERP) solutions across industries.",
    url: "https://github.com/AbdalrhmanAbdoAlhade/Optivize",
    liveUrl: "https://optivize.vercel.app",
  },
];
