export interface TechMatrixFramework {
  name: string;
  isPrimary?: boolean;
  tooltipEn: string;
  tooltipAr: string;
}

export interface TechMatrixCard {
  id: string;
  code: string;
  name: string;
  badgeEn: string;
  badgeAr: string;
  summaryEn: string;
  summaryAr: string;
  isCore: boolean;
  frameworks: TechMatrixFramework[];
}

export interface InfraTool {
  name: string;
  group: 'data' | 'architecture' | 'devops';
  categoryEn: string;
  categoryAr: string;
  tooltipEn: string;
  tooltipAr: string;
}

export interface ProcessStep {
  step: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  deliverablesEn: string[];
  deliverablesAr: string[];
}

export interface TimelineEntry {
  year: string;
  periodEn: string;
  periodAr: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  projects: string[];
  tech: string[];
}

export interface LiveSiteEntry {
  url: string;
  label: string;
  host: string;
  category: 'web' | 'app';
}

export const MARQUEE_TERMS: string[] = [
  'PHP 8+ / Laravel',
  'Go (Golang)',
  'TypeScript',
  'React',
  'Multi-Tenancy',
  'RBAC Security',
  'ZATCA Phase 2',
  'Double-Entry Ledger',
  'PostgreSQL',
  'Redis Queues',
  'Docker & CI/CD',
  'REST & Webhooks',
];

export const TECH_MATRIX_CARDS: TechMatrixCard[] = [
  {
    id: 'php',
    code: 'PHP',
    name: 'PHP / Laravel',
    badgeEn: 'Core Specialization · SaaS & ERP',
    badgeAr: 'التخصص الأساسي · أنظمة SaaS والـ ERP',
    summaryEn:
      'Architecting multi-tenant cloud backends, payment lifecycles, and ZATCA Phase 2 integrations.',
    summaryAr:
      'بناء الأنظمة الخلفية واسعة النطاق ومتعددة المستأجرين، وبنية المدفوعات، وتكاملات ZATCA المعتمدة.',
    isCore: true,
    frameworks: [
      {
        name: 'Laravel',
        isPrimary: true,
        tooltipEn: 'Multi-Tenant SaaS platforms, enterprise ERP backends & secure payment flows',
        tooltipAr: 'بناء أنظمة Multi-Tenant SaaS ومنصات ERP متكاملة وبوابات دفع آمنة',
      },
      {
        name: 'Sanctum & Policies',
        isPrimary: true,
        tooltipEn: 'Stateless API token authentication and granular RBAC policy gates',
        tooltipAr: 'التحقق من التوكنات وصلاحيات RBAC الدقيقة على مستوى كل طلب API',
      },
      {
        name: 'Livewire',
        tooltipEn: 'Reactive server-driven interfaces for real-time admin dashboards',
        tooltipAr: 'واجهات تفاعلية ديناميكية فورية للوحات التحكم والتقارير الإدارية',
      },
      {
        name: 'Symfony Components',
        tooltipEn: 'HTTP foundation, CLI workers & high-performance data serializers',
        tooltipAr: 'مكونات HTTP و Console و Serializer لمعالجة البيانات عالية الكثافة',
      },
    ],
  },
  {
    id: 'golang',
    code: 'Go',
    name: 'Go (Golang)',
    badgeEn: 'Core Specialization · High Concurrency',
    badgeAr: 'التخصص الأساسي · تزامن وأداء فائق',
    summaryEn:
      'Engine for low-latency microservices, concurrent workers, and high-throughput APIs.',
    summaryAr:
      'محرك الخدمات المصغرة (Microservices) وواجهات البرمجة فائقة السرعة ذات الاستهلاك المنخفض للذاكرة.',
    isCore: true,
    frameworks: [
      {
        name: 'Gin',
        isPrimary: true,
        tooltipEn: 'High-throughput REST microservices handling thousands of req/sec',
        tooltipAr: 'بناء خدمات مصغرة وAPIs عالية السرعة لمعالجة آلاف الطلبات في الثانية',
      },
      {
        name: 'Fiber',
        isPrimary: true,
        tooltipEn: 'Ultra-fast HTTP engine built on Fasthttp for latency-critical services',
        tooltipAr: 'محرك REST فائق السرعة مبني على Fasthttp للمهام الحساسة للزمن',
      },
      {
        name: 'GORM',
        tooltipEn: 'Type-safe ORM with strict ACID transaction management and migrations',
        tooltipAr: 'إدارة قواعد البيانات والعلاقات المعقدة والمعاملات الذرّية (ACID) بأمان تام',
      },
      {
        name: 'Goroutines & gRPC',
        tooltipEn: 'Concurrent background pipelines and typed inter-service RPC communication',
        tooltipAr: 'معالجة متزامنة في الخلفية وتواصل سريع وموثوق بين الخدمات الموزعة',
      },
    ],
  },
  {
    id: 'typescript',
    code: 'TS',
    name: 'TypeScript',
    badgeEn: 'Full-Stack · Strict Type Safety',
    badgeAr: 'تطوير متكامل · أمان نوعي صارم',
    summaryEn:
      'End-to-end type-safe frontends and modular backends with zero runtime contract drift.',
    summaryAr:
      'تطوير واجهات حديثة وخوادم معيارية بعقود بيانات صارمة تمنع الأخطاء قبل التشغيل.',
    isCore: false,
    frameworks: [
      {
        name: 'Next.js',
        isPrimary: true,
        tooltipEn: 'Full-stack web platforms with SSR, routing, and high-speed SEO',
        tooltipAr: 'تطبيقات ويب متكاملة مع SSR وأداء استثنائي لمحركات البحث SEO',
      },
      {
        name: 'NestJS',
        tooltipEn: 'Enterprise Node architecture with DI and clean modular boundaries',
        tooltipAr: 'بنية خوادم مؤسسية مع Dependency Injection وتصميم معياري نظيف',
      },
      {
        name: 'Prisma',
        tooltipEn: 'Strongly typed database schemas, queries, and automated migrations',
        tooltipAr: 'مخططات واستعلامات قواعد بيانات آمنة النوعية بالكامل مع ترحيل آلي',
      },
    ],
  },
  {
    id: 'javascript',
    code: 'JS',
    name: 'JavaScript',
    badgeEn: 'Reactive UI & Web Ecosystem',
    badgeAr: 'بيئة الويب والواجهات التفاعلية',
    summaryEn:
      'Interactive single-page dashboards, WebSockets, and asynchronous event services.',
    summaryAr:
      'بناء لوحات تحكم تفاعلية وخدمات لحظية غير متزامنة عبر الويب والخوادم.',
    isCore: false,
    frameworks: [
      {
        name: 'React',
        isPrimary: true,
        tooltipEn: 'Component-driven responsive UIs and complex interactive ERP dashboards',
        tooltipAr: 'واجهات مستخدم تفاعلية متجاوبة ولوحات تحكم ERP سلسة وسريعة',
      },
      {
        name: 'Node.js',
        tooltipEn: 'Asynchronous I/O services, real-time WebSockets & background workers',
        tooltipAr: 'الخدمات غير المتزامنة، اتصالات WebSockets اللحظية، والمهام المجدولة',
      },
      {
        name: 'Express.js',
        tooltipEn: 'Lightweight API gateways and custom authentication middlewares',
        tooltipAr: 'بناء بوابات API خفيفة وبرمجيات وسيطة (Middlewares) مخصصة للمصادقة',
      },
    ],
  },
];

export const INFRA_TOOLS: InfraTool[] = [
  {
    name: 'PostgreSQL',
    group: 'data',
    categoryEn: 'Database',
    categoryAr: 'قواعد بيانات',
    tooltipEn: 'Advanced indexing, JSONB & isolated schemas for multi-tenant SaaS',
    tooltipAr: 'فهارس متقدمة، JSONB، وعزل كامل لبيانات الشركات في أنظمة Multi-Tenant',
  },
  {
    name: 'MySQL',
    group: 'data',
    categoryEn: 'Database',
    categoryAr: 'قواعد بيانات',
    tooltipEn: 'InnoDB tuning, complex query optimization and financial ledger transactions',
    tooltipAr: 'محرك InnoDB، تحسين الاستعلامات المعقدة، والعمليات المالية المحاسبية',
  },
  {
    name: 'Redis',
    group: 'data',
    categoryEn: 'Cache & Queues',
    categoryAr: 'تخزين مؤقت وطوابير',
    tooltipEn: 'Queue dispatching, high-speed caching & API rate limiting',
    tooltipAr: 'إدارة طوابير المهام (Queues)، والتخزين المؤقت السريع، وتحديد معدل الطلبات',
  },
  {
    name: 'Multi-Tenancy',
    group: 'architecture',
    categoryEn: 'Cloud Architecture',
    categoryAr: 'المعمارية السحابية',
    tooltipEn: 'Complete database and subdomain isolation per tenant in a shared platform',
    tooltipAr: 'عزل قواعد البيانات والنطاقات الفرعية لكل شركة في نظام سحابي موحد',
  },
  {
    name: 'REST APIs & Webhooks',
    group: 'architecture',
    categoryEn: 'API Contracts',
    categoryAr: 'واجهات الربط',
    tooltipEn: 'OpenAPI compliant contracts with reliable event-driven webhooks',
    tooltipAr: 'واجهات قياسية موثقة بمعايير OpenAPI مع Webhooks لإشعارات الأحداث',
  },
  {
    name: 'JWT & OAuth (Sanctum)',
    group: 'architecture',
    categoryEn: 'Security & RBAC',
    categoryAr: 'الأمان والصلاحيات',
    tooltipEn: 'Secure token validation and granular permission checks on every request',
    tooltipAr: 'التحقق الآمن من الهوية والتوكنات وعزل الصلاحيات عند كل طلب',
  },
  {
    name: 'Docker & Compose',
    group: 'devops',
    categoryEn: 'Containers',
    categoryAr: 'الحاويات السحابية',
    tooltipEn: 'Containerizing services for consistent dev & production environments',
    tooltipAr: 'توحيد بيئات التطوير والإنتاج وعزل الخدمات في حاويات مستقلة',
  },
  {
    name: 'CI/CD Pipelines',
    group: 'devops',
    categoryEn: 'Automation',
    categoryAr: 'الأتمتة والنشر',
    tooltipEn: 'Automated test runs, build verification and zero-downtime deploys',
    tooltipAr: 'أتمتة الاختبارات والبناء والنشر المستمر دون انقطاع للخدمة',
  },
];

export const ENGINEERING_PROCESS: ProcessStep[] = [
  {
    step: '01',
    titleEn: 'Discovery & Requirements Analysis',
    titleAr: 'الاستكشاف وتحليل المتطلبات',
    descEn:
      'In-depth comprehension of business logic, request lifecycles, user personas, expected traffic throughput, and third-party integration constraints.',
    descAr:
      'فهم عميق لنموذج العمل، ودورات حياة الطلبات، وفئات المستخدمين، وحجم حركة البيانات المتوقع، والأنظمة الخارجية المطلوب التكامل معها.',
    deliverablesEn: ['Process Flow Diagrams', 'Schema Specifications', 'Security & Latency Baselines'],
    deliverablesAr: ['مخطط تدفق العمليات', 'هيكلة البيانات وقواعد البيانات', 'معايير الأمان والأداء'],
  },
  {
    step: '02',
    titleEn: 'System Design & Technical Architecture',
    titleAr: 'التصميم المعماري والهيكلي',
    descEn:
      'Architecting tenant isolation models, RBAC role-permission matrices, OpenAPI contracts, and Redis caching/queue strategies.',
    descAr:
      'اختيار الأنماط المعمارية الأنسب: نموذج عزل المستأجرين، مصفوفة الصلاحيات RBAC، عقود الـ APIs، واستراتيجيات التخزين المؤقت.',
    deliverablesEn: ['Cloud Architecture Diagrams', 'API Contract Specifications', 'Tenant Isolation Blueprint'],
    deliverablesAr: ['مخطط المعمارية السحابية', 'توثيق عقود الـ APIs', 'نموذج عزل المستأجرين'],
  },
  {
    step: '03',
    titleEn: 'Clean Coding & Rigorous Testing',
    titleAr: 'البناء والتطوير النظيف',
    descEn:
      'Writing clean, test-driven code adhering to SOLID principles, ensuring ACID guarantees on ledger entries, and validating endpoints with automated tests.',
    descAr:
      'كتابة كود نظيف وقابل للصيانة يتبع مبادئ SOLID، وتطبيق المعاملات المحاسبية الدقيقة ACID، وإجراء اختبارات مؤتمتة شاملة.',
    deliverablesEn: ['Production-Ready Backend', 'Strictly Validated Endpoints', 'Automated Test Coverage'],
    deliverablesAr: ['أنظمة خلفية جاهزة للإنتاج', 'معاملات آمنة ومشفّرة', 'تغطية باختبارات مؤتمتة'],
  },
  {
    step: '04',
    titleEn: 'Deployment & Continuous Monitoring',
    titleAr: 'النشر والمراقبة المستمرة',
    descEn:
      'Containerized deployment with zero-downtime CI/CD pipelines, live logging, health monitoring, and comprehensive developer documentation.',
    descAr:
      'نشر المنظومة عبر بيئات سحابية مؤمّنة وحاويات Docker، وإعداد مسارات CI/CD، ومراقبة الأداء وسجلات الأخطاء مع توثيق كامل.',
    deliverablesEn: ['Zero-Downtime Deployment', 'Live Health Monitoring', 'Complete API & Admin Docs'],
    deliverablesAr: ['نشر مباشر ومستقر', 'مراقبة التوافرية والأداء', 'توثيق كامل للـ APIs'],
  },
];

export const CAREER_TIMELINE: TimelineEntry[] = [
  {
    year: '2026',
    periodEn: 'Current · Enterprise & Multi-Tenant SaaS',
    periodAr: 'الحاضر · أنظمة SaaS والمؤسسات الكبرى',
    titleEn: 'Engineering Multi-Tenant SaaS & ZATCA Integration',
    titleAr: 'هندسة أنظمة Multi-Tenant والربط المالي مع ZATCA',
    descEn:
      'Architecting enterprise-scale platforms including BillPro SA and Lawyers SaaS ERP. Implemented complete tenant isolation, double-entry balanced ledger engines, automated payout calculations, and ZATCA Phase 2 compliance.',
    descAr:
      'تطوير منصات مؤسسية متقدمة مثل BillPro SA ونظام إدارة مكاتب المحاماة Lawyers SaaS ERP، مع تطبيق عزل تام للبيانات لكل مستأجر، ومحرك القيود المزدوجة والتسويات المالية، والربط مع هيئة الزكاة والضريبة والجمارك (ZATCA).',
    projects: ['BillPro SA', 'Lawyers SaaS ERP', 'Jewelry Souqna SA', 'Asas Al-Jawhara'],
    tech: ['Laravel', 'Go', 'Multi-Tenancy', 'ZATCA', 'RBAC', 'Docker'],
  },
  {
    year: '2025',
    periodEn: '2025 · Live Delivery Platforms & On-Demand Ecosystems',
    periodAr: '2025 · منصات التوصيل والتجارة والتطبيقات الحية',
    titleEn: 'Multi-Vendor Systems & Production Mobile APIs',
    titleAr: 'أنظمة متعددة المتاجر وواجهات REST APIs للجوال',
    descEn:
      'Built high-throughput production backends and APIs serving thousands of active users: Souqna SA marketplace, UMQ Marine Sports platform, FAZ Travel ecosystem, and QuickCart Taswaq delivery. Integrated GPS geolocation, Firebase FCM, and digital wallets.',
    descAr:
      'بناء الأنظمة الخلفية وواجهات الـ APIs لمنصات حية تخدم آلاف المستخدمين والرحلات: منصة سوقنا SOUQNA SA، ومنصة أُمَق UMQ، وتطبيق فاز FAZ، وتسواق QuickCart للتوصيل، مع التتبع الجغرافي والإشعارات اللحظية.',
    projects: ['Souqna SA', 'UMQ Maritime App', 'FAZ Travel', 'QuickCart Taswaq', 'PlayPro'],
    tech: ['Laravel', 'REST APIs', 'Firebase FCM', 'GPS / Maps', 'EdfaPay', 'Sanctum'],
  },
  {
    year: '2024',
    periodEn: '2024 · Database Optimization & Scalable Services',
    periodAr: '2024 · التوسع في قواعد البيانات والخدمات السحابية',
    titleEn: 'Scalable Web Platforms & Community Applications',
    titleAr: 'بناء منصات الويب والمشاريع الخدمية والخيرية',
    descEn:
      'Designed and launched scalable digital platforms including AST Oman, Khayrat donation logistics app, and Al-Bawaba. Focused on SQL query optimization, robust caching layers, and external payment/shipping integrations.',
    descAr:
      'تصميم وإطلاق مشاريع رقمية واسعة شملت AST Oman، وتطبيق خيرات لتوزيع التبرعات عبر الخرائط، وتطبيق البوابة، مع التركيز على تحسين استعلامات SQL والتكامل مع بوابات الدفع وشركات الشحن.',
    projects: ['AST Oman', 'Khayrat App', 'Al-Bawaba'],
    tech: ['PHP', 'MySQL', 'PostgreSQL', 'Redis', 'REST APIs'],
  },
];

const RAW_LIVE_SITES =
  'gefco.sa,alahrm.com,edustationsegy.com,playprodammam.com,alimny.zh-innovation.tech,asas-al-jawhara.rouqy-jewellery.com,coordinator-reg.rouqy-jewellery.com,link.rouqy-jewellery.com,services.rouqy-jewellery.com,faz-an.com,billpro-sa.com,lavanderesto.com,quickcart.rouqy-jewellery.com,lawyer.rouqy-jewellery.com,play.google.com/store/apps/details?id=com.kera.zhcoding&hl=ar,play.google.com/store/apps/details?id=umq.app.umq&hl=ar,play.google.com/store/apps/details?id=com.zh.suquna.app,play.google.com/store/apps/details?id=com.zala3ba.zala3baapp&hl=ar,zh-innovation.com,growth-fast.netlify.app,noverys-cars.netlify.app,neocampus-site.netlify.app,linktree.souqna-sa.com,linktree.faz-an.com,devotix-media.faz-an.com,3asaf-perfumes.netlify.app,abdaealmasi.store,aflaj-cd.sa,aflaj-cd.store,aflajaskhia.sa,ahsinalhadith.sa,alastura.com,alastura.tech,albabir-cd.sa,albabir-cd.site,albabir-cd.store,albabir.sa,alghala-q.sa,alrayith-br.sa,alrayith-d.sa,alsarayje.com,altanmia-alia.sa,altanmia-alia.site,altanmia-alia.store,alyateem.com,amayer-hs.sa,amayer-hs.store,ambari-q.sa,asiruh-m.sa,ehsan-e.sa,hayahwaqf.com,kera.sa,luxurytouch.net,mabnaa.online,mabniun.shop,mahalani-br.sa,maqzaa-ber.sa,masaged.com,meal.sa,migzabir.com,modernmas.sa,muzhira-cd.sa,nice-store.netlify.app,q-kubara.sa,quran-es.sa,quran.com,rithbir.com,sabia-cd.sa,souqna-sa.com,sptraining.sa,tahfizali.com,umq.sa,walidaeen.com,waqf-yateem.com,zh-coding.com'.split(
    ','
  );

const APP_LABELS: Record<string, string> = {
  'play.google.com/store/apps/details?id=com.kera.zhcoding&hl=ar': 'FAZ Travel (فاز)',
  'play.google.com/store/apps/details?id=umq.app.umq&hl=ar': 'UMQ Maritime (أُمَق)',
  'play.google.com/store/apps/details?id=com.zh.suquna.app': 'Jewelry Souqna (سوقنا)',
  'play.google.com/store/apps/details?id=com.zala3ba.zala3baapp&hl=ar': 'Zala3ba App (زلعبة)',
};

export const LIVE_SITES_DIRECTORY: LiveSiteEntry[] = RAW_LIVE_SITES.map((entry) => {
  const isApp = entry.startsWith('play.google.com');
  const host = entry.split('/')[0] ?? entry;
  return {
    url: `https://${entry}`,
    label: isApp ? APP_LABELS[entry] ?? host : host,
    host,
    category: isApp ? 'app' : 'web',
  };
});
