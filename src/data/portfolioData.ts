export type Language = 'en' | 'ar';
export type ProjectCategoryFilter = 'all' | 'web' | 'mobile' | 'api' | 'opensource';

export interface ApiRawProject {
  id: number | string;
  title: string;
  description?: string | null;
  image?: string | null;
  image_mockup?: string | null;
  github_link?: string | null;
  live_link?: string | null;
  project_type?: string | null;
  duration?: string | null;
  end_date?: string | null;
  location?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
}

export interface ProjectItem {
  id: string;
  numericId: number;
  title: string;
  category: string;
  categoryAr: string;
  platformType: 'web' | 'mobile' | 'both';
  isFeatured: boolean;
  artworkId: string;
  imageUrl: string | null;
  mockupUrl: string | null;
  stack: string[];
  year: string;
  durationLabel: string;
  durationLabelAr: string;
  summary: string;
  fullDescription: string;
  liveUrl: string | null;
  isPlayStore: boolean;
  githubUrl: string | null;
}

export interface OpenSourceRepo {
  name: string;
  language: string;
  descriptionEn: string;
  descriptionAr: string;
  url: string;
  liveUrl?: string;
}

export interface ApiShowcaseTab {
  id: string;
  titleEn: string;
  titleAr: string;
  tag: string;
  descEn: string;
  descAr: string;
  language: string;
  code: string;
}

export interface IntegrationItem {
  nameEn: string;
  nameAr: string;
  categoryEn: string;
  categoryAr: string;
}

export interface StackItem {
  id: string;
  name: string;
  role: string;
  roleAr: string;
  description: string;
  descriptionAr: string;
}

export interface StatItem {
  id: 'experience' | 'projects' | 'passion';
  value: string;
  label: string;
  labelAr: string;
}

export interface ServiceItem {
  id: 'backend' | 'fullstack' | 'api' | 'deployment';
  title: string;
  titleAr: string;
  subtitle: string;
  subtitleAr: string;
  details: string;
  detailsAr: string;
}

export const API_BASE_URL = 'https://api.zh-innovation.tech';

export const PROFILE = {
  name: 'Abdalrhman AbdoAlhade',
  nameAr: 'عبدالرحمن عبدالهادي',
  email: 'contact@zh-innovation.tech',
  whatsapp: 'https://wa.me/201023402756',
  whatsappNumber: '+20 102 340 2756',
  github: 'https://github.com/AbdalrhmanAbdoAlhade',
  linkedin: 'https://www.linkedin.com/in/abdalrhman-abdalnabe/',
  youtube: 'https://youtube.com/@AbdalrhmanAbdo',
  siteUrl: 'https://abdalrhman-abdo-alhade.vercel.app',
  avatar: 'https://avatars.githubusercontent.com/u/161177575?v=4',
};

export const UI_COPY = {
  en: {
    nav: {
      work: 'Work',
      about: 'About',
      stack: 'Stack',
      contact: 'Contact',
      letsTalk: "Let's Talk",
    },
    hero: {
      availability: 'Available for new opportunities',
      headlineStart: 'I build digital products',
      headlineLine2Prefix: 'that work',
      headlineAccent: 'beautifully.',
      role: 'Full-Stack Developer',
      lead: 'Building scalable web platforms, robust APIs, and thoughtful user experiences.',
      ctaPrimary: 'Explore selected work',
      ctaSecondary: 'Contact me',
    },
    projects: {
      kicker: 'Selected Work',
      heading: 'Some of my projects',
      viewAll: 'View all projects',
      showFeatured: 'Show compact row',
      searchPlaceholder: 'Search projects or tech stack...',
      tabs: {
        all: 'All',
        web: 'Web Apps',
        mobile: 'Mobile Apps',
        api: 'API & Backend',
        opensource: 'Open Source',
      },
      sort: {
        newest: 'Featured & Newest',
        oldest: 'Oldest',
        alpha: 'Alphabetical',
      },
      syncing: 'Syncing live projects from API...',
      liveBadge: 'Live API',
      caseStudy: 'Project Overview',
      stackUsed: 'Technology Stack',
      visitLive: 'Visit Live Project',
      viewPlayStore: 'Google Play',
      viewGithub: 'GitHub Repo',
      close: 'Close',
      filterByStack: 'Filtered by',
      clearFilter: 'Clear filter',
      emptyState: 'No projects match the current filter.',
    },
    apiSection: {
      kicker: 'Backend & API Architecture',
      heading: 'Production APIs & Integrations',
      subheading:
        'Live REST APIs, multi-tenant RBAC policy gates, and ACID double-entry accounting engines powering web & mobile platforms.',
      integrationsHeading: 'Production Integrations',
      openSourceHeading: 'Open Source on GitHub',
      viewRepo: 'View Repository',
      viewLive: 'Live Demo',
    },
    about: {
      kicker: 'About Me',
      heading: 'About Me',
      bio: "I'm Abdalrhman AbdoAlhade, a Senior Full-Stack Engineer specializing in Laravel, Go, React, and TypeScript—designing multi-tenant SaaS systems, ZATCA Phase 2 e-invoicing, and scalable APIs.",
      cta: 'Learn more about me',
      modalTitle: 'Engineering Profile & Experience',
      modalIntro:
        'Over 5 years of shipping production platforms across fintech, legal SaaS, e-commerce, logistics, and mobile apps—powering 1M+ monthly API requests with reliable backend architectures.',
      principlesTitle: 'Core Engineering Principles',
      principles: [
        'Multi-tenant SaaS & granular RBAC authorization gates built with Laravel & Go.',
        'ZATCA Phase 2 e-invoicing, EdfaPay / Mada checkout, and idempotent REST APIs.',
        'Dockerized environments with MySQL, PostgreSQL, and Redis caching.',
        'Responsive React & TypeScript interfaces engineered for speed across devices.',
      ],
    },
    services: {
      kicker: 'Capabilities',
      heading: 'What I Do',
    },
    footer: {
      ctaPrefix: "Let's build something great",
      ctaAccent: 'together.',
      copied: 'Email copied',
      copyHint: 'Copy email',
      whatsappLabel: 'WhatsApp',
      backToTop: 'Back to top',
    },
    contactModal: {
      title: "Let's build something together",
      subtitle: 'Tell me about your product, timeline, or reach out directly via WhatsApp or email.',
      directWhatsapp: 'Chat on WhatsApp',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Omar Hassan',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@company.com',
      messageLabel: 'Project Details',
      messagePlaceholder: 'Share a brief overview of what you are building...',
      sendButton: 'Send Message',
      sentTitle: 'Message ready to send',
      sentBody:
        'Your inquiry has been prepared. You can also reach me directly at contact@zh-innovation.tech or via WhatsApp.',
      sendAnother: 'Send another message',
    },
  },
  ar: {
    nav: {
      work: 'الأعمال',
      about: 'عني',
      stack: 'التقنيات',
      contact: 'تواصل',
      letsTalk: 'لنتحدث',
    },
    hero: {
      availability: 'متاح لفرص عمل ومشاريع جديدة',
      headlineStart: 'أبني منتجات رقمية',
      headlineLine2Prefix: 'تعمل',
      headlineAccent: 'بإتقان.',
      role: 'مهندس برمجيات أول Full-Stack',
      lead: 'أطوّر منصات ويب قابلة للتوسع، واجهات برمجة قوية، وتجارب مستخدم مدروسة.',
      ctaPrimary: 'استكشف أبرز الأعمال',
      ctaSecondary: 'تواصل معي',
    },
    projects: {
      kicker: 'أعمال مختارة',
      heading: 'بعض من مشاريعي',
      viewAll: 'عرض كل المشاريع',
      showFeatured: 'العرض المختصر',
      searchPlaceholder: 'ابحث باسم المشروع أو التقنية...',
      tabs: {
        all: 'الكل',
        web: 'تطبيقات الويب',
        mobile: 'تطبيقات الجوال',
        api: 'واجهات الـ API',
        opensource: 'مشاريع مفتوحة المصدر',
      },
      sort: {
        newest: 'المميزة والأحدث',
        oldest: 'الأقدم',
        alpha: 'ترتيب أبجدي',
      },
      syncing: 'جاري مزامنة المشاريع من الـ API...',
      liveBadge: 'API مباشر',
      caseStudy: 'نظرة عامة على المشروع',
      stackUsed: 'التقنيات المستخدمة',
      visitLive: 'معاينة المشروع',
      viewPlayStore: 'جوجل بلاي',
      viewGithub: 'كود GitHub',
      close: 'إغلاق',
      filterByStack: 'تصفية حسب',
      clearFilter: 'إلغاء التصفية',
      emptyState: 'لا توجد مشاريع مطابقة لخيارات البحث الحالية.',
    },
    apiSection: {
      kicker: 'هندسة الخوادم والـ API',
      heading: 'واجهات برمجة وتكاملات إنتاجية',
      subheading:
        'أنظمة REST API حية، صلاحيات RBAC متعددة المستأجرين، ومحركات محاسبية بالقيد المزدوج تخدم تطبيقات الويب والجوال.',
      integrationsHeading: 'التكاملات الإنتاجية',
      openSourceHeading: 'مشاريع مفتوحة المصدر على GitHub',
      viewRepo: 'عرض المستودع',
      viewLive: 'معاينة حية',
    },
    about: {
      kicker: 'نبذة عني',
      heading: 'من أنا',
      bio: 'أنا عبدالرحمن عبدالهادي، مهندس برمجيات أول متخصص في Laravel و Go و React و TypeScript—أصمم منصات SaaS متعددة المستأجرين، أنظمة الفوترة ZATCA، وواجهات API عالية الأداء.',
      cta: 'اعرف المزيد عني',
      modalTitle: 'الملف الهندسي والخبرات',
      modalIntro:
        'أكثر من 5 سنوات في إطلاق منصات إنتاجية في التقنية المالية، الأنظمة القانونية، التجارة الإلكترونية، اللوجستيات، وتطبيقات الجوال—تخدم أكثر من مليون طلب API شهرياً.',
      principlesTitle: 'مبادئ الهندسة الأساسية',
      principles: [
        'منصات SaaS متعددة المستأجرين وصلاحيات RBAC دقيقة باستخدام Laravel و Go.',
        'الفوترة الإلكترونية ZATCA المرحلة الثانية، بوابات الدفع EdfaPay، وواجهات REST موثوقة.',
        'بيئات Docker متكاملة مع قواعد بيانات MySQL و PostgreSQL و Redis.',
        'واجهات React و TypeScript سريعة الاستجابة ومتوافقة مع جميع الشاشات.',
      ],
    },
    services: {
      kicker: 'الخدمات',
      heading: 'ما أقدمه',
    },
    footer: {
      ctaPrefix: 'لنبني شيئاً رائعاً',
      ctaAccent: 'معاً.',
      copied: 'تم نسخ البريد',
      copyHint: 'نسخ البريد',
      whatsappLabel: 'واتساب',
      backToTop: 'العودة للأعلى',
    },
    contactModal: {
      title: 'لنبني مشروعك القادم معاً',
      subtitle: 'أخبرني عن فكرة مشروعك أو تواصل معي مباشرة عبر الواتساب أو البريد.',
      directWhatsapp: 'محادثة واتساب مباشرة',
      nameLabel: 'الاسم',
      namePlaceholder: 'مثال: عمر حسن',
      emailLabel: 'البريد الإلكتروني',
      emailPlaceholder: 'you@company.com',
      messageLabel: 'تفاصيل المشروع',
      messagePlaceholder: 'شاركني نبذة مختصرة عن المشروع المطلوب...',
      sendButton: 'إرسال الرسالة',
      sentTitle: 'تم تجهيز رسالتك بنجاح',
      sentBody: 'يمكنك أيضاً مراسلتي مباشرة عبر البريد contact@zh-innovation.tech أو عبر الواتساب.',
      sendAnother: 'إرسال رسالة أخرى',
    },
  },
} as const;

export const TECH_STACK: StackItem[] = [
  {
    id: 'PHP',
    name: 'PHP',
    role: 'Backend Core',
    roleAr: 'الأساس البرمجي للخادم',
    description: 'Modern PHP 8.x type-safe server architectures and high-throughput APIs.',
    descriptionAr: 'تطوير خوادم حديثة باستخدام PHP 8 بكتابة آمنة وأداء عالٍ.',
  },
  {
    id: 'Laravel',
    name: 'Laravel',
    role: 'Web Framework',
    roleAr: 'إطار عمل الخلفية',
    description: 'Multi-tenant SaaS, Sanctum auth, ZATCA Phase 2, queues, and REST APIs.',
    descriptionAr: 'منصات SaaS، صلاحيات Sanctum، الفوترة الإلكترونية ZATCA، وواجهات REST.',
  },
  {
    id: 'React',
    name: 'React',
    role: 'UI Engineering',
    roleAr: 'تطوير الواجهات',
    description: 'Component-driven interfaces with fast rendering and clean state flows.',
    descriptionAr: 'واجهات تفاعلية مبنية على المكونات بأداء سريع وتجربة سلسة.',
  },
  {
    id: 'TypeScript',
    name: 'TypeScript',
    role: 'Type Safety',
    roleAr: 'أمان الأنواع',
    description: 'Strict contracts between frontend views and backend API payloads.',
    descriptionAr: 'تطابق صارم للبيانات بين الواجهة الأمامية والخادم لتقليل الأخطاء.',
  },
  {
    id: 'MySQL',
    name: 'MySQL',
    role: 'Relational Data',
    roleAr: 'قواعد البيانات',
    description: 'Normalized schemas, composite indexing, and zero-lock migrations.',
    descriptionAr: 'تصميم جداول مترابطة وفهرسة دقيقة لاستعلامات فائقة السرعة.',
  },
  {
    id: 'Docker',
    name: 'Docker',
    role: 'Containers & CI',
    roleAr: 'الحاويات والنشر',
    description: 'Reproducible multi-service containers for staging and production.',
    descriptionAr: 'بيئات تشغيل معزولة ومتطابقة بين التطوير والإنتاج.',
  },
];

export const STATS: StatItem[] = [
  {
    id: 'experience',
    value: '5+',
    label: 'Years Experience',
    labelAr: 'سنوات الخبرة',
  },
  {
    id: 'projects',
    value: '25+',
    label: 'Live Platforms',
    labelAr: 'منصة منجزة',
  },
  {
    id: 'passion',
    value: '100%',
    label: 'Delivery Commitment',
    labelAr: 'التزام بالجودة',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'backend',
    title: 'Backend Systems',
    titleAr: 'أنظمة الـ Backend',
    subtitle: 'Scalable & Secure APIs',
    subtitleAr: 'واجهات برمجة آمنة وقابلة للتوسع',
    details: 'Multi-tenant PHP, Laravel & Go architectures, RBAC, queues, and optimized MySQL/PostgreSQL.',
    detailsAr: 'أنظمة Laravel و Go متعددة المستأجرين، صلاحيات RBAC، وقواعد بيانات محسنة.',
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Applications',
    titleAr: 'تطبيقات متكاملة',
    subtitle: 'Modern Web Solutions',
    subtitleAr: 'حلول ويب حديثة وسريعة',
    details: 'End-to-end web products pairing responsive React + TypeScript UIs with solid backends.',
    detailsAr: 'منتجات متكاملة تجمع بين واجهات React و TypeScript وخوادم عالية الاعتمادية.',
  },
  {
    id: 'api',
    title: 'API Architecture',
    titleAr: 'هندسة واجهات البرمجة',
    subtitle: 'Clean & Efficient Design',
    subtitleAr: 'تصميم نظيف وعالي الكفاءة',
    details: 'Idempotent REST APIs, EdfaPay/Mada payments, ZATCA e-invoicing, and shipping webhooks.',
    detailsAr: 'واجهات REST API، بوابات الدفع EdfaPay، الفوترة ZATCA، وربط شركات الشحن.',
  },
  {
    id: 'deployment',
    title: 'Deployment & Reliability',
    titleAr: 'النشر والاعتمادية',
    subtitle: 'Production Ready Systems',
    subtitleAr: 'أنظمة جاهزة للإنتاج',
    details: 'Dockerized environments, automated CI/CD pipelines, monitoring, and zero-downtime releases.',
    detailsAr: 'حاويات Docker، أتمتة النشر، ومراقبة مستمرة لضمان استقرار الأنظمة.',
  },
];

export const API_SHOWCASE_TABS: ApiShowcaseTab[] = [
  {
    id: 'mobile-api',
    titleEn: 'High-Throughput Mobile & Web REST APIs',
    titleAr: 'واجهات برمجية عالية الأداء (RESTful APIs)',
    tag: 'Performance & Integrations',
    descEn:
      'Production-ready backends serving mobile apps and reactive web dashboards with live GPS geolocation, Firebase FCM notifications, and idempotency guarantees.',
    descAr:
      'أنظمة خلفية جاهزة للإنتاج تخدم تطبيقات الجوال ولوحات التحكم، مع دعم التتبع الجغرافي (GPS)، وإشعارات Firebase الفورية، ومفاتيح عدم التكرار (Idempotency).',
    language: 'http',
    code: `POST /api/v1/orders/checkout HTTP/1.1
Host: api.zh-innovation.tech
Authorization: Bearer 89|sanctum_verified_token
X-Idempotency-Key: idem_948f2c81e9b2
Content-Type: application/json

{
  "cart_id": "cart_9921",
  "payment_method": "edfapay",
  "coordinates": { "lat": 24.7136, "lng": 46.6753 }
}

HTTP/1.1 200 OK
{
  "status": "processing",
  "order_id": 40219,
  "fcm_dispatched": true,
  "zatca_status": "reported"
}`,
  },
  {
    id: 'rbac-gate',
    titleEn: 'Multi-Tenant RBAC Policy Gate',
    titleAr: 'بوابة صلاحيات متعددة المستأجرين (RBAC)',
    tag: 'Laravel Security & Isolation',
    descEn:
      'Strict tenant isolation and role-based policy enforcement across admins, law firms, merchants, and field staff.',
    descAr:
      'عزل كامل لبيانات المستأجرين وتطبيق صارم لصلاحيات الأدوار بين الإدارة والمكاتب والمحامين والتجار.',
    language: 'php',
    code: `// Policy Gate: Granular Legal Case Authorization
public function manageCase(User $user, LegalCase $case): bool
{
    if ($user->hasRole('admin')) return true;

    if ($user->hasRole('lawyer')) {
        return $case->assigned_lawyer_id === $user->id
            && $case->status->allowsLawyerEdits();
    }

    if ($user->hasRole('law_firm')) {
        return $case->firm_id === $user->firm_id;
    }

    return false;
}`,
  },
  {
    id: 'ledger-go',
    titleEn: 'Double-Entry Ledger & Automated Payouts',
    titleAr: 'محرك القيود المحاسبية والتسويات (Go)',
    tag: 'Fintech & ACID Accounting',
    descEn:
      'Double-entry bookkeeping engine ensuring automated mathematical balance (Debit = Credit), platform commission splits, and automated bank payout reconciliation.',
    descAr:
      'نظام محاسبي يعتمد على القيد المزدوج لضمان توازن الحسابات آلياً (Debit = Credit)، وحساب عمولات المنصة وأوامر التحويل المالي بأمان تام.',
    language: 'go',
    code: `// Go Microservice: Double-Entry Balanced Transaction
func ProcessMerchantPayout(ctx context.Context, merchantID string, amountCents int64) error {
    commissionCents := int64(float64(amountCents) * 0.05) // 5% fee
    netPayable := amountCents - commissionCents

    tx := ledger.NewTransaction()
    tx.Debit(fmt.Sprintf("MerchantWallet:%s", merchantID), amountCents)
    tx.Credit("PlatformCommissionAccount", commissionCents)
    tx.Credit("GatewayPayableAccount", netPayable)

    // Strictly verifies Debit == Credit before atomic commit
    return tx.CommitIfBalanced(ctx)
}`,
  },
];

export const PRODUCTION_INTEGRATIONS: IntegrationItem[] = [
  { nameEn: 'Payment Gateways (EdfaPay / Mada)', nameAr: 'بوابات الدفع الإلكتروني (EdfaPay / Mada)', categoryEn: 'Fintech', categoryAr: 'مدفوعات' },
  { nameEn: 'Couriers (Aramex / SMSA / Naqel)', nameAr: 'شركات الشحن والتوصيل (Aramex / SMSA / Naqel)', categoryEn: 'Logistics', categoryAr: 'شحن ولوجستيات' },
  { nameEn: 'ZATCA Phase 2 E-Invoicing', nameAr: 'الفوترة الإلكترونية (ZATCA المرحلة الثانية)', categoryEn: 'Compliance', categoryAr: 'امتثال حكومي' },
  { nameEn: 'Push Notifications (Firebase FCM)', nameAr: 'الإشعارات الفورية (Firebase FCM)', categoryEn: 'Real-time', categoryAr: 'إشعارات' },
  { nameEn: 'SMS & OTP Verification', nameAr: 'رسائل التوثيق (SMS Gateways / OTP)', categoryEn: 'Security', categoryAr: 'أمان' },
  { nameEn: 'Live Geolocation (Google Maps / GPS)', nameAr: 'الخرائط والتتبع الحي (Google Maps / GPS)', categoryEn: 'Maps', categoryAr: 'خرائط' },
];

export const OPEN_SOURCE_REPOS: OpenSourceRepo[] = [
  {
    name: 'ZH-Zephyr',
    language: 'PHP',
    descriptionEn: 'High-performance, zero-dependency pure PHP MVC micro-framework built for shared hosting and REST APIs.',
    descriptionAr: 'إطار عمل MVC خفيف وعالي الأداء بلغة PHP نقية بدون أي اعتماديات، مخصص للاستضافة المشتركة وواجهات REST APIs.',
    url: 'https://github.com/AbdalrhmanAbdoAlhade/ZH-Zephyr',
  },
  {
    name: 'Durar-app',
    language: 'PHP',
    descriptionEn: 'Laravel REST API for a jewelry & gemstones marketplace with live auctions, EdfaPay checkout, and Firebase FCM.',
    descriptionAr: 'Laravel REST API لمتجر المجوهرات والأحجار الكريمة والنيازك مع مزادات مباشرة، EdfaPay، وإشعارات Firebase.',
    url: 'https://github.com/AbdalrhmanAbdoAlhade/Durar-app',
  },
  {
    name: 'Subscription-Lifecycle-Engine-app',
    language: 'Laravel 12',
    descriptionEn: 'Laravel 12 subscription lifecycle backend handling plan discovery, renewals, role separation, and payment state transitions.',
    descriptionAr: 'محرك متكامل لإدارة دورة حياة الاشتراكات لمنصات SaaS مع فصل كامل بين صلاحيات المستخدم والإدارة وحالات الدفع.',
    url: 'https://github.com/AbdalrhmanAbdoAlhade/Subscription-Lifecycle-Engine-app',
  },
  {
    name: 'QuickCart-app',
    language: 'PHP',
    descriptionEn: 'Production-ready multi-vendor delivery API supporting 4 user roles, granular access control, coupons, and real-time notifications.',
    descriptionAr: 'API جاهز للإنتاج لتطبيق توصيل متعدد المتاجر يدعم 4 أدوار مستخدمين، إدارة الطلبات، الكوبونات، والإشعارات اللحظية.',
    url: 'https://github.com/AbdalrhmanAbdoAlhade/QuickCart-app',
  },
  {
    name: 'WhatsApp-ProSaaS',
    language: 'TypeScript',
    descriptionEn: 'Full-stack bilingual WhatsApp automation SaaS platform built with TypeScript and modern dashboard workflows.',
    descriptionAr: 'منصة SaaS متكاملة لأتمتة وإدارة محادثات الواتساب بدعم كامل للغتين العربية والإنجليزية.',
    url: 'https://github.com/AbdalrhmanAbdoAlhade/WhatsApp-ProSaaS',
  },
  {
    name: 'Optivize',
    language: 'TypeScript',
    descriptionEn: 'High-performance web interface showcasing Enterprise Resource Planning (ERP) solutions across industries.',
    descriptionAr: 'واجهة عرض احترافية لأنظمة تخطيط موارد المؤسسات (ERP) المصممة لمختلف القطاعات المهنية.',
    url: 'https://github.com/AbdalrhmanAbdoAlhade/Optivize',
    liveUrl: 'https://optivize.vercel.app',
  },
];

const FEATURED_IDS = new Set([1, 2, 3, 4, 12, 13, 15, 17, 21, 31, 32, 37]);

const TECH_PATTERNS: Array<{ name: string; regex: RegExp }> = [
  { name: 'Laravel', regex: /\b(laravel)\b/i },
  { name: 'PHP', regex: /\b(php|laravel)\b/i },
  { name: 'Go (Golang)', regex: /\b(go|golang)\b/i },
  { name: 'React', regex: /\b(react|reactjs)\b/i },
  { name: 'TypeScript', regex: /\b(typescript)\b/i },
  { name: 'Multi-Tenant', regex: /(multi-tenant|multi-tenancy|متعدد المستأجرين)/i },
  { name: 'RBAC', regex: /(rbac|صلاحيات|multi-role)/i },
  { name: 'ZATCA', regex: /\b(zatca|الفوترة الإلكترونية|e-invoicing)\b/i },
  { name: 'REST API', regex: /\b(rest|restful|api|apis)\b/i },
  { name: 'Docker', regex: /\b(docker|container)\b/i },
  { name: 'PostgreSQL', regex: /\b(postgresql|postgres)\b/i },
  { name: 'MySQL', regex: /\b(mysql)\b/i },
  { name: 'Redis', regex: /\b(redis|cache|queues)\b/i },
  { name: 'Firebase', regex: /\b(firebase|fcm)\b/i },
  { name: 'Flutter', regex: /\b(flutter|dart)\b/i },
  { name: 'EdfaPay', regex: /(edfapay|دفع إلكتروني|بوابات الدفع|payment)/i },
];

function cleanProjectTitle(raw: string): string {
  let t = raw
    .trim()
    .replace(/^[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F1E6}-\u{1F1FF}\u{1F600}-\u{1F64F}\u{1F680}-\u{1F6FF}\uFE0F]+\s*/u, '')
    .replace(/\s+/g, ' ');
  if (/^Durarدرر$/i.test(t)) return 'درر (Durar)';
  if (/^gefco\s*:\s*/i.test(t)) return `${t.replace(/^gefco\s*:\s*/i, '').trim()} (GEFCO)`;
  if (t === 'البوابه') return 'البوابة';
  if (/^تطبيق\s+play\s*pro$/i.test(t)) return 'تطبيق PlayPro';
  return t.replace(/([A-Za-z0-9]):([\u0600-\u06FF])/g, '$1: $2');
}

function cleanDescription(raw?: string | null): { shortText: string; fullText: string } {
  if (!raw || raw === 'None' || raw === 'null') {
    return { shortText: '', fullText: '' };
  }
  const fullText = raw
    .replace(/\r\n/g, '\n')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/^#+\s*/gm, '')
    .replace(/^[-*]\s+/gm, '• ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  const singleLine = fullText.replace(/\n+/g, ' ').replace(/\s+/g, ' ').trim();
  if (singleLine.length <= 150) {
    return { shortText: singleLine, fullText };
  }
  const cut = singleLine.slice(0, 150);
  const lastSpace = cut.lastIndexOf(' ');
  return {
    shortText: `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).trim()}…`,
    fullText,
  };
}

function resolveArtworkId(title: string, liveUrl: string | null): string {
  const haystack = `${title} ${liveUrl ?? ''}`.toLowerCase();
  if (haystack.includes('zen')) return 'zen-cafe';
  if (haystack.includes('zala3ba') || haystack.includes('ذاللعبة')) return 'zala3ba';
  if (haystack.includes('gefco')) return 'gefco';
  if (haystack.includes('faz')) return 'faz-an';
  if (haystack.includes('quran')) return 'quran-com';
  if (haystack.includes('taswaq') || haystack.includes('quickcart') || haystack.includes('تسواق')) return 'taswaq';
  return 'default';
}

function resolveAssetUrl(path?: string | null): string | null {
  if (!path || path === 'None' || path === 'null') return null;
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  return `${API_BASE_URL}${path.startsWith('/') ? '' : '/'}${path}`;
}

function sanitizeLiveLink(raw?: string | null): { url: string | null; isPlayStore: boolean } {
  if (!raw || raw === 'None' || raw === 'null') return { url: null, isPlayStore: false };
  let link = raw.trim();
  if (link.includes('play.google.com/store/games') && !link.includes('id=')) {
    return { url: null, isPlayStore: false };
  }
  if (!link.startsWith('http://') && !link.startsWith('https://')) {
    link = `https://${link}`;
  }
  return { url: link, isPlayStore: link.includes('play.google.com/store/apps/details') };
}

function extractStack(text: string, isWeb: boolean, isMobile: boolean): string[] {
  const found: string[] = [];
  for (const item of TECH_PATTERNS) {
    if (item.regex.test(text)) {
      found.push(item.name);
    }
  }
  if (found.length === 0) {
    if (isWeb) found.push('Laravel', 'React', 'MySQL');
    if (isMobile) found.push('REST API', 'Flutter', 'Firebase');
  }
  return found.slice(0, 5);
}

export function normalizeApiProjects(rawList: ApiRawProject[]): ProjectItem[] {
  const grouped = new Map<string, ApiRawProject[]>();

  for (const row of rawList) {
    if (!row || typeof row.title !== 'string') continue;
    const key = cleanProjectTitle(row.title).toLowerCase().replace(/\s+/g, ' ').trim();
    const bucket = grouped.get(key) ?? [];
    bucket.push(row);
    grouped.set(key, bucket);
  }

  const normalized: ProjectItem[] = [];

  for (const [, group] of grouped.entries()) {
    const primary = group[0];
    const cleanTitle = cleanProjectTitle(primary.title);
    const bestDesc = group.reduce(
      (best, cur) => ((cur.description?.length ?? 0) > best.length ? cur.description ?? '' : best),
      primary.description ?? ''
    );

    const { shortText, fullText } = cleanDescription(bestDesc);
    const hasWeb = group.some((g) => !g.project_type || g.project_type.toLowerCase().includes('web'));
    const hasMobile = group.some((g) => g.project_type?.toLowerCase().includes('mobile'));
    const platformType: 'web' | 'mobile' | 'both' =
      hasWeb && hasMobile ? 'both' : hasMobile ? 'mobile' : 'web';

    const category =
      platformType === 'both'
        ? 'Web & Mobile Platform'
        : platformType === 'mobile'
        ? 'Mobile Application'
        : 'Web Application';

    const categoryAr =
      platformType === 'both'
        ? 'منصة ويب وجوال'
        : platformType === 'mobile'
        ? 'تطبيق جوال'
        : 'تطبيق ويب';

    const imgEntry = group.find((g) => g.image && g.image !== 'None' && g.image !== 'null');
    const mockupEntry = group.find((g) => g.image_mockup && g.image_mockup !== 'None' && g.image_mockup !== 'null');

    let liveUrl: string | null = null;
    let isPlayStore = false;
    for (const g of group) {
      const parsed = sanitizeLiveLink(g.live_link);
      if (parsed.url) {
        liveUrl = parsed.url;
        isPlayStore = parsed.isPlayStore;
        break;
      }
    }

    let githubUrl: string | null = null;
    for (const g of group) {
      if (g.github_link && g.github_link.trim() && g.github_link !== 'None' && g.github_link !== 'null') {
        githubUrl = g.github_link.trim();
        if (!githubUrl.startsWith('http')) githubUrl = `https://${githubUrl}`;
        break;
      }
    }

    const endDate = group.find((g) => g.end_date && g.end_date !== 'None' && g.end_date !== 'null')?.end_date;
    const year = endDate ? String(new Date(endDate).getFullYear() || 2025) : '2025';
    const durationRaw = group.find((g) => g.duration && g.duration !== 'None' && g.duration !== 'null')?.duration;
    const numericId = Number(primary.id) || normalized.length + 1;
    const isFeatured = group.some((g) => FEATURED_IDS.has(Number(g.id)));

    normalized.push({
      id: `project-${numericId}`,
      numericId,
      title: cleanTitle,
      category,
      categoryAr,
      platformType,
      isFeatured,
      artworkId: resolveArtworkId(cleanTitle, liveUrl),
      imageUrl: resolveAssetUrl(imgEntry?.image),
      mockupUrl: resolveAssetUrl(mockupEntry?.image_mockup),
      stack: extractStack(`${cleanTitle} ${fullText}`, hasWeb, hasMobile),
      year,
      durationLabel: durationRaw ? durationRaw.replace(/أشهر|اشهر/g, 'months').trim() : 'Production',
      durationLabelAr: durationRaw ? durationRaw.replace(/months/gi, 'أشهر').trim() : 'إنتاجي',
      summary: shortText || fullText,
      fullDescription: fullText,
      liveUrl,
      isPlayStore,
      githubUrl,
    });
  }

  return normalized.sort((a, b) => {
    if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
    return a.numericId - b.numericId;
  });
}

export const FALLBACK_RAW_PROJECTS: ApiRawProject[] = [
  {
    id: 1,
    title: 'ZEN Cafe – منصة المقاهي والطلبات الإلكترونية',
    description:
      'منصة رقمية متكاملة لإدارة المقاهي والمطاعم والطلبات الإلكترونية، حجوزات الطاولات، وإدارة القوائم متعددة الفروع عبر Laravel و React و MySQL.',
    image: '/storage/projects/images/JgUDKXP0KcJ8sKeQ5dioszOc7pp5ZprJBp6Qf8VJ.png',
    live_link: 'https://zensacafe.com/',
    project_type: 'Web Application',
    end_date: '2025-10-01T00:00:00.000000Z',
  },
  {
    id: 3,
    title: 'ذاللعبة (Zala3ba) – لعبة الأسئلة والتحديات الجماعية',
    description:
      'تطبيق ترفيهي وتحديات جماعية على الهواتف الذكية مع غرف لعب فورية، لوحات صدارة، وإشعارات Firebase FCM وواجهات REST API.',
    image: '/storage/projects/images/6ll3Ay2SGXLbrmy55DLeGF01sCEBF7UtY7BlnKz9.png',
    live_link: 'https://play.google.com/store/apps/details?id=com.zala3ba.zala3baapp',
    project_type: 'Mobile application',
    end_date: '2025-08-15T00:00:00.000000Z',
  },
  {
    id: 2,
    title: 'gefco:شركة مصنع التميز الذهبي',
    description:
      'منصة حلول لوجستية وشحن متكاملة لإدارة الأساطيل، تتبع الشحنات، وتنسيق خطوط النقل والتوريد باستخدام Laravel و MySQL و Docker.',
    image: '/storage/projects/images/iX3frSsY5jY7yeNCvlP9G3fVUX0lpwKJtFBUMRR5.png',
    live_link: 'https://gefco.sa/',
    project_type: 'Web Application',
    end_date: '2025-05-10T00:00:00.000000Z',
  },
  {
    id: 6,
    title: 'FAZ – منصة فاز لحلول الأعمال والسياحة',
    description:
      'منصة حلول أعمال وحجوزات متكاملة للويب والجوال مع لوحات تحكم إدارية وتكامل بوابات الدفع EdfaPay و REST APIs.',
    image: '/storage/projects/images/JAIXN0pmAox4Z8YsVTL1An8fSxRoR0JJgR6xSMtK.png',
    live_link: 'https://faz-an.com/',
    project_type: 'Web Application',
    end_date: '2025-07-10T00:00:00.000000Z',
  },
  {
    id: 37,
    title: 'منصة Quran.com – اقرأ واستمع وادرس القرآن الكريم',
    description:
      'تجربة قراءة سريعة للقرآن الكريم مع تلاوة صوتية متزامنة، فهرسة للتفسير، وبحث نصي فوري باستخدام React و TypeScript.',
    image: '/storage/projects/images/vIk7MI2SIERFUB8lAab3HnDVUbTJ50gh7KRuaeAN.png',
    live_link: 'https://quran.com/ar',
    project_type: 'Web Application',
    end_date: '2025-06-01T00:00:00.000000Z',
  },
  {
    id: 4,
    title: 'تسواق (Taswaq) - منصة QuickCart للتوصيل',
    description:
      'منصة تجارة إلكترونية وتوصيل متعددة المتاجر تدعم 4 أدوار مستخدمين، إدارة الطلبات، الكوبونات، الدفع الإلكتروني، والإشعارات اللحظية.',
    image: '/storage/projects/images/5e1gdq5J85aI9YLtf32h6MXL7CYaeiQidKl9fJvs.png',
    live_link: 'https://quickcart.rouqy-jewellery.com/',
    project_type: 'Mobile application',
    end_date: '2025-11-07T00:00:00.000000Z',
  },
  {
    id: 12,
    title: 'BillPro SA - نظام الفوترة الإلكترونية والربط مع ZATCA',
    description:
      'منصة سحابية متعددة المستأجرين (Multi-Tenant SaaS) وواجهة برمجة تطبيقات REST API للالتزام الكامل بمتطلبات الفوترة الإلكترونية ZATCA المرحلة الأولى والثانية عبر Laravel و Docker.',
    image: '/storage/projects/images/AW8P5i9zTxNpGgGg1vsKKQdPbq1hPEPwe3IwyGBU.jpg',
    live_link: 'https://billpro-sa.com/',
    project_type: 'Web Application',
    end_date: '2026-04-08T00:00:00.000000Z',
  },
  {
    id: 13,
    title: 'منصة إديوتيك (Edutic / Alimny) - B2B SaaS Learning Platform',
    description:
      'منصة تعليمية سحابية متكاملة (SaaS) مبنية بـ Laravel و Laravel Sanctum لتقديم واجهات RESTful APIs آمنة لإدارة التعليم عن بعد والكورسات والاشتراكات.',
    image: '/storage/projects/images/qeAbXExN5Sam0x1PdksQFCOFKFttw9yUwnrqYkzp.png',
    live_link: 'https://alimny.zh-innovation.tech/',
    project_type: 'Web Application',
    end_date: '2025-08-29T00:00:00.000000Z',
  },
  {
    id: 17,
    title: 'منصة سوقنا (SOUQNA SA)',
    description:
      'سوق إلكتروني شامل للويب والجوال مع نظام دفع EdfaPay وربط شحن Aramex و SMSA، وإدارة صلاحيات متعددة وبنية Laravel + MySQL.',
    image: '/storage/projects/images/R3TWxAfjD40ZWEm5a7ChfGWnweagtULuwMnJiSF9.png',
    live_link: 'https://souqna-sa.com',
    project_type: 'Web Application',
    end_date: '2025-12-01T00:00:00.000000Z',
  },
  {
    id: 21,
    title: 'نظام إدارة مكاتب المحاماة (Lawyers Multi-Tenant SaaS ERP)',
    description:
      'نظام ERP سحابي متعدد المستأجرين لمكاتب المحاماة مع صلاحيات RBAC دقيقة، إدارة القضايا والموظفين، والقيود المحاسبية.',
    image: '/storage/projects/images/45sAmmY65w6cfCoujrBlnCIhFebDfQGOydLvdM2X.png',
    live_link: 'https://zh-innovation.tech/',
    project_type: 'Web Application',
    end_date: '2026-02-11T00:00:00.000000Z',
  },
  {
    id: 31,
    title: 'درر (Durar) – متجر المجوهرات والأحجار الكريمة',
    description:
      'منصة ويب وجوال متكاملة لبيع والمزايدة على المجوهرات والأحجار الكريمة مع بوابة الدفع EdfaPay وإشعارات Firebase FCM.',
    image: '/storage/projects/images/ZTnPSlUTiWfV7FvgvyQqAIStCn8cqJmFPUdGlUWv.png',
    live_link: 'https://durar.rouqy-jewellery.com/',
    project_type: 'Web Application',
    end_date: '2026-01-10T00:00:00.000000Z',
  },
  {
    id: 5,
    title: 'تطبيق PlayPro',
    description:
      'تطبيق رياضي وترفيهي متكامل لحجز الملاعب والمنشآت الرياضية وإدارة الحجوزات والأنشطة عبر واجهات API سريعة.',
    image: '/storage/projects/images/AOgnNIp6hdmguSgSbd4sciQnctUhcAPhFducwCmF.png',
    live_link: 'https://playprodammam.com/',
    project_type: 'Mobile application',
    end_date: '2025-09-26T00:00:00.000000Z',
  },
];

export const FALLBACK_PROJECTS: ProjectItem[] = normalizeApiProjects(FALLBACK_RAW_PROJECTS);

export async function fetchPortfolioProjects(): Promise<{
  projects: ProjectItem[];
  source: 'api' | 'fallback';
}> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5500);
    const res = await fetch(`${API_BASE_URL}/api/projects`, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const json = await res.json();
    const list: ApiRawProject[] = Array.isArray(json) ? json : json?.data ?? [];
    const normalized = normalizeApiProjects(list);
    if (normalized.length > 0) {
      return { projects: normalized, source: 'api' };
    }
    return { projects: FALLBACK_PROJECTS, source: 'fallback' };
  } catch {
    return { projects: FALLBACK_PROJECTS, source: 'fallback' };
  }
}
