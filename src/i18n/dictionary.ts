/*
  Single source of truth for every user-facing string.
  Arabic is the default language. Keep keys identical in both trees —
  the `Dictionary` type below enforces that at compile time.

  TODO markers = content only you can confirm (metrics, quotes, video titles).
*/

const en = {
  meta: {
    title: "Abdalrhman Abdo — Senior Software Engineer · Multi-tenant SaaS & Payments",
    description:
      "Backend-focused full-stack engineer (Laravel, Go, React/TypeScript). I build multi-tenant SaaS, ZATCA Phase 2 e-invoicing, and payment-ready platforms that scale. Open for freelance.",
  },
  a11y: {
    skip: "Skip to content",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    themeToDark: "Switch to dark theme",
    themeToLight: "Switch to light theme",
    langSwitch: "التبديل إلى العربية",
    prev: "Previous projects",
    next: "Next projects",
    close: "Close",
    externalLink: "opens in a new tab",
  },
  nav: {
    work: "Work",
    services: "Services",
    process: "Process",
    content: "Tutorials",
    contact: "Contact",
    hire: "Hire me",
    langShort: "ع",
  },
  narration: {
    on: "Narration on",
    off: "Narration off",
    listen: "Listen",
    stop: "Stop",
    unavailable: "Audio clip not available yet",
  },
  hero: {
    badge: "Open for freelance & contract work",
    eyebrow: "Abdalrhman Abdo · Senior Software Engineer",
    title: "I build multi-tenant SaaS & payment-ready platforms that scale.",
    sub: "Backend-focused full-stack engineer — Laravel, Go and React/TypeScript. I design the tenancy, permissions, invoicing and payment layers most teams get wrong the first time.",
    ctaPrimary: "Hire me",
    ctaSecondary: "View work",
    trust: [
      { value: "6+", label: "years shipping production" },
      { value: "30+", label: "platforms shipped" },
      { value: "ZATCA", label: "Phase 2 compliant invoicing" },
    ],
  },
  guide: {
    terminal: "// you can skip this. but the terminal is kind of the fun part.",
    stats: "// numbers I can actually defend in an interview.",
    work: "// every card below solved a real problem for a real client. click one.",
    skills: "// hover to pause. it's not a screensaver, it's my toolbox.",
    services: "// pick one. or pick all of them, I won't judge.",
    process: "// no surprises. you always know what ships next.",
    content: "// I teach Laravel in Arabic — explaining it is how I know I understand it.",
    testimonials: "// what people say when I'm not in the room.",
    contact: "// the button below actually works. try it.",
  },
  terminal: {
    label: "Intro terminal",
    skip: "Skip",
    replay: "Replay",
    lines: [
      { cmd: "whoami", out: "abdalrhman — senior software engineer, backend-first" },
      { cmd: "cat stack.txt", out: "laravel · go · react · typescript · mysql · redis · docker" },
      { cmd: "ls ./specialties", out: "multi-tenancy/  rbac/  zatca-phase2/  payments/  realtime/" },
      { cmd: "uptime --career", out: "6+ years · 30+ platforms in production" },
      { cmd: "./hire --status", out: "available ✓  — reply time < 24h" },
    ],
  },
  stats: {
    kicker: "Proof",
    title: "Built, shipped, and still running.",
    items: [
      { value: 30, suffix: "+", label: "Platforms shipped to production" },
      { value: 6, suffix: "+", label: "Years of professional engineering" },
      { value: 5, suffix: "+", label: "Payment & gov. integrations" },
      { value: 15, suffix: "M+", label: "Monthly API requests served" },
    ],
    note: "Figures reflect production systems I designed or led.",
  },
  work: {
    kicker: "Selected work",
    title: "Case studies, not screenshots.",
    sub: "Problem → what I built → stack → result. Open any card for the architecture.",
    open: "Read case study",
    visit: "Visit live site",
    labels: {
      problem: "The problem",
      solution: "What I built",
      architecture: "Architecture highlights",
      stack: "Stack",
      role: "My role",
      outcome: "Outcome",
    },
    imagePlaceholder: "Screenshot coming soon",
    items: {
      rouqy: {
        title: "Rouqy Jewellery Platform",
        category: "E-commerce · Multi-storefront",
        summary: "One commerce core powering several jewellery storefronts with their own catalogs and checkouts.",
        problem:
          "Several jewellery brands each needed a storefront, but maintaining separate codebases meant every fix and feature had to ship five times.",
        solution:
          "A shared Laravel commerce core with per-store configuration, catalogs, and branding — each brand gets its own domain while the business runs one back office.",
        architecture: [
          "Store resolved per domain, isolating catalogs, orders and settings",
          "Webhook-verified payment flow with idempotent order fulfilment",
          "Queue-driven notifications and stock updates",
        ],
        role: "Lead backend engineer — architecture, APIs, payments",
        outcome: "New storefronts launch on the existing core instead of a new build.",
        metric: "TODO: e.g. “new store live in 3 days”",
      },
      zatca: {
        title: "ZATCA E-Invoicing SaaS",
        category: "SaaS · Gov. compliance",
        summary: "Multi-tenant invoicing that signs, reports and clears invoices with ZATCA Phase 2.",
        problem:
          "Saudi businesses had to meet ZATCA Phase 2 (Fatoora) integration rules — cryptographic stamps, QR codes, and real-time clearance — without an in-house team.",
        solution:
          "A multi-tenant SaaS where each company onboards its own CSID, issues compliant invoices, and tracks clearance/reporting status from one dashboard.",
        architecture: [
          "Per-tenant certificate & key storage, isolated from other tenants",
          "UBL 2.1 XML generation, hashing, signing and QR encoding",
          "Retry-safe submission queue with full audit trail per invoice",
        ],
        role: "Backend architect — tenancy, compliance engine, integrations",
        outcome: "Tenants issue Phase 2-compliant invoices without touching the ZATCA APIs themselves.",
        metric: "TODO: e.g. “N tenants · N invoices cleared”",
      },
      traway: {
        title: "Traway Travel Platform",
        category: "Travel · Aggregation",
        summary: "Flights, hotels, tours, visas and eSIM — one booking flow over many suppliers.",
        problem:
          "A travel business wanted to sell five product lines that each came from a different supplier API with different data shapes and failure modes.",
        solution:
          "A unified booking layer that normalizes supplier responses into one product model, with a single cart, checkout and order history.",
        architecture: [
          "Adapter per supplier behind a common booking contract",
          "Cached search results to cut supplier calls and latency",
          "Payment captured only after supplier confirmation",
        ],
        role: "Backend lead — integrations & booking engine",
        outcome: "Adding a new supplier means writing one adapter, not touching checkout.",
        metric: "TODO: add bookings or conversion metric",
      },
      academy: {
        title: "Academy Multi-tenant Platform",
        category: "EdTech · B2B SaaS",
        summary: "Each academy gets its own branded learning platform from one codebase.",
        problem:
          "Training academies wanted their own branded LMS but could not afford a custom build or hosting per client.",
        solution:
          "A multi-tenant learning platform: courses, enrolments, payments and certificates, with tenant-level branding and fine-grained roles for staff, instructors and students.",
        architecture: [
          "Tenant isolation at the query layer with tenant-aware caching",
          "Role & permission matrix per tenant (RBAC)",
          "Payment gateway integration for course checkout",
        ],
        role: "Full-stack engineer — architecture, RBAC, payments",
        outcome: "New academies are provisioned as tenants, not projects.",
        metric: "TODO: e.g. “N academies onboarded”",
      },
      zala3ba: {
        title: "Zala3ba Gaming Platform",
        category: "Gaming · Real-time",
        summary: "Group trivia and challenge game with live rounds and scoring.",
        problem:
          "A party-game concept needed rounds, scoring and turns to stay in sync across every player’s phone in real time.",
        solution:
          "Backend APIs plus real-time broadcasting so every device sees the same question, timer and score at the same moment.",
        architecture: [
          "Event broadcasting over WebSockets for game state",
          "Server-authoritative timers and scoring to prevent cheating",
          "Mobile-first API consumed by the Flutter app",
        ],
        role: "Backend engineer — game engine & real-time layer",
        outcome: "Published on Google Play with live multiplayer sessions.",
        metric: "TODO: e.g. installs or concurrent sessions",
      },
      marine: {
        title: "Marine Services Platform",
        category: "Marketplace · Bookings",
        summary: "Booking marketplace for diving trips and marine activities.",
        problem:
          "Marine activity providers had no shared channel to publish trips, manage capacity and take bookings.",
        solution:
          "A multi-vendor booking platform with provider dashboards, trip scheduling, capacity limits and online payment.",
        architecture: [
          "Multi-vendor model with provider-scoped permissions",
          "Capacity-aware booking to prevent overselling trips",
          "API serving both web dashboard and mobile app",
        ],
        role: "Backend engineer — marketplace & booking APIs",
        outcome: "Live on Google Play serving providers and customers.",
        metric: "TODO: add bookings or provider count",
      },
      erth: {
        title: "Erth Alsham Real Estate",
        category: "Real estate · Listings",
        summary: "Property listings platform with search, filters and lead capture.",
        problem: "A real-estate agency needed listings that are easy to manage and easy to find.",
        solution:
          "A listings platform with an admin panel, rich property search and enquiry capture routed to the sales team.",
        architecture: [
          "Indexed filters for fast property search",
          "Admin roles for agents vs. managers",
          "SEO-friendly listing pages",
        ],
        role: "Full-stack engineer",
        outcome: "Agency manages its full inventory online.",
        metric: "TODO: add leads or traffic metric",
      },
      lawyers: {
        title: "Law Firm Management SaaS",
        category: "SaaS · Multi-tenant",
        summary: "Multi-tenant system for law offices: cases, clients, sessions and billing.",
        problem: "Law offices ran cases, deadlines and billing across spreadsheets and chat threads.",
        solution:
          "A multi-tenant case management system with per-office data isolation, granular staff permissions and invoicing.",
        architecture: [
          "Office-level tenancy with strict data isolation",
          "Fine-grained RBAC for partners, lawyers and assistants",
          "Scheduled reminders for court sessions and deadlines",
        ],
        role: "Backend architect",
        outcome: "Offices run their full case workflow in one place.",
        metric: "TODO: add offices or cases metric",
      },
    },
  },
  skills: {
    kicker: "Toolbox",
    title: "The stack I reach for.",
  },
  services: {
    kicker: "Services",
    title: "What I can build for you.",
    sub: "Scoped engagements with clear deliverables — not open-ended hours.",
    whatYouGet: "What you get",
    cta: "Discuss this",
    items: [
      {
        id: "backend",
        title: "API & backend architecture",
        desc: "Clean, documented APIs that your web and mobile apps can rely on.",
        bullets: ["Domain model & database design", "Versioned REST APIs with docs", "Auth, queues and caching done right"],
      },
      {
        id: "saas",
        title: "Multi-tenant SaaS",
        desc: "Turn a single-client product into a platform you can sell many times.",
        bullets: ["Tenant isolation strategy", "Fine-grained RBAC", "Subscription & billing flows"],
      },
      {
        id: "zatca",
        title: "E-invoicing (ZATCA Phase 2)",
        desc: "Compliant invoicing integrated into your existing system.",
        bullets: ["CSID onboarding & signing", "XML, QR and clearance/reporting", "Audit trail & retry handling"],
      },
      {
        id: "payments",
        title: "Payment integrations",
        desc: "Checkout that charges correctly — every time, including retries.",
        bullets: ["EdfaPay and other local gateways", "Webhook verification & idempotency", "Refunds and reconciliation"],
      },
      {
        id: "devops",
        title: "Performance & DevOps",
        desc: "Faster responses and servers you don’t have to babysit.",
        bullets: ["Query & cache profiling", "Linux / CloudPanel server setup", "Zero-downtime deploys & backups"],
      },
    ],
  },
  process: {
    kicker: "How I work",
    title: "Four steps. No black box.",
    steps: [
      { title: "Discover", desc: "We map the business problem, constraints and success metric before any code." },
      { title: "Design", desc: "Architecture, data model and a phased plan you can review and sign off." },
      { title: "Build in phases", desc: "Working increments every week, deployed to a staging link you can click." },
      { title: "Deliver & support", desc: "Production launch, documentation, handover and post-launch support." },
    ],
  },
  content: {
    kicker: "Teaching",
    title: "Laravel tutorials in Arabic.",
    sub: "I publish practical Laravel content on YouTube — the same patterns I use in production.",
    channel: "Visit the channel",
    watch: "Watch",
    videos: [
      // TODO: replace titles with your real video titles and set videoId in src/data/site.ts
      { title: "Building a multi-tenant app in Laravel" },
      { title: "Roles & permissions the right way" },
      { title: "Integrating a payment gateway with webhooks" },
    ],
  },
  testimonials: {
    kicker: "Recommendations",
    title: "Clients & colleagues.",
    placeholderBadge: "Placeholder",
  },
  contact: {
    kicker: "Contact",
    title: "Have a platform to build? Let’s talk.",
    sub: "Tell me about the project. I reply within 24 hours with questions or a next step.",
    form: {
      name: "Your name",
      email: "Email",
      projectType: "Project type",
      budget: "Budget range",
      message: "Project details",
      messageHint: "What are you building, and what does success look like?",
      submit: "Send message",
      sending: "Sending…",
      success: "Thanks — your message is in. I’ll reply within 24 hours.",
      error: "Something went wrong sending your message. Please email or WhatsApp me directly.",
      choose: "Choose one",
      projectTypes: [
        "New SaaS platform",
        "Backend / API for an app",
        "ZATCA e-invoicing integration",
        "Payment gateway integration",
        "Performance / DevOps",
        "Something else",
      ],
      budgets: ["Under $2k", "$2k – $5k", "$5k – $15k", "$15k+", "Not sure yet"],
      errors: {
        name: "Please enter your name.",
        email: "Please enter a valid email address.",
        projectType: "Please choose a project type.",
        budget: "Please choose a budget range.",
        message: "Please write at least 20 characters.",
      },
    },
    direct: "Or reach me directly",
    whatsapp: "WhatsApp",
    email: "Email",
    linkedin: "LinkedIn",
    cv: "Download CV",
  },
  footer: {
    rights: "All rights reserved.",
    built: "Built with React, Vite & Tailwind.",
    top: "Back to top",
  },
};

export type Dictionary = typeof en;

const ar: Dictionary = {
  meta: {
    title: "عبدالرحمن عبده — مهندس برمجيات أول · منصات SaaS متعددة المستأجرين والمدفوعات",
    description:
      "مهندس برمجيات متكامل بخلفية قوية في الأنظمة الخلفية (Laravel وGo وReact/TypeScript). أبني منصات SaaS متعددة المستأجرين، والفوترة الإلكترونية للمرحلة الثانية من ZATCA، ومنصات جاهزة للدفع وقابلة للتوسع. متاح للعمل الحر.",
  },
  a11y: {
    skip: "تخطَّ إلى المحتوى",
    menuOpen: "فتح القائمة",
    menuClose: "إغلاق القائمة",
    themeToDark: "التبديل إلى الوضع الداكن",
    themeToLight: "التبديل إلى الوضع الفاتح",
    langSwitch: "Switch to English",
    prev: "المشاريع السابقة",
    next: "المشاريع التالية",
    close: "إغلاق",
    externalLink: "يفتح في تبويب جديد",
  },
  nav: {
    work: "الأعمال",
    services: "الخدمات",
    process: "طريقة العمل",
    content: "الدروس",
    contact: "تواصل",
    hire: "وظّفني",
    langShort: "EN",
  },
  narration: {
    on: "التعليق الصوتي مفعّل",
    off: "التعليق الصوتي متوقف",
    listen: "استمع",
    stop: "إيقاف",
    unavailable: "المقطع الصوتي غير متاح بعد",
  },
  hero: {
    badge: "متاح لمشاريع العمل الحر والتعاقد",
    eyebrow: "عبدالرحمن عبده · مهندس برمجيات أول",
    title: "أبني منصات SaaS متعددة المستأجرين وجاهزة للدفع، تكبر مع عملك.",
    sub: "مهندس متكامل تركيزي الأساسي على الأنظمة الخلفية — Laravel وGo وReact/TypeScript. أصمم طبقات المستأجرين والصلاحيات والفوترة والدفع التي يتعثر فيها أغلب الفرق من أول مرة.",
    ctaPrimary: "وظّفني",
    ctaSecondary: "شاهد أعمالي",
    trust: [
      { value: "+6", label: "سنوات في بيئات الإنتاج" },
      { value: "+30", label: "منصة تم إطلاقها" },
      { value: "ZATCA", label: "فوترة متوافقة مع المرحلة الثانية" },
    ],
  },
  guide: {
    terminal: "// تقدر تتخطاها، بس بصراحة الطرفية هي الجزء الممتع.",
    stats: "// أرقام أقدر أدافع عنها في أي مقابلة.",
    work: "// كل بطاقة هنا حلّت مشكلة حقيقية لعميل حقيقي. جرّب تفتح وحدة.",
    skills: "// مرّر المؤشر ليتوقف. هذه ليست شاشة توقف، هذه أدواتي.",
    services: "// اختر خدمة، أو اخترها كلها، ما راح أحكم عليك.",
    process: "// بدون مفاجآت. دائماً تعرف وش اللي بيتسلّم بعدها.",
    content: "// أشرح Laravel بالعربي، لأن الشرح هو اختباري الحقيقي للفهم.",
    testimonials: "// اللي يقولونه عني لما أكون مو موجود.",
    contact: "// الزر اللي تحت يشتغل فعلاً. جرّبه.",
  },
  terminal: {
    label: "طرفية تعريفية",
    skip: "تخطَّ",
    replay: "إعادة",
    lines: [
      { cmd: "whoami", out: "عبدالرحمن — مهندس برمجيات أول، الأنظمة الخلفية أولاً" },
      { cmd: "cat stack.txt", out: "laravel · go · react · typescript · mysql · redis · docker" },
      { cmd: "ls ./specialties", out: "multi-tenancy/  rbac/  zatca-phase2/  payments/  realtime/" },
      { cmd: "uptime --career", out: "+6 سنوات · +30 منصة في بيئة الإنتاج" },
      { cmd: "./hire --status", out: "متاح ✓ — الرد خلال أقل من 24 ساعة" },
    ],
  },
  stats: {
    kicker: "الإثبات",
    title: "بُنيت، أُطلقت، وما زالت تعمل.",
    items: [
      { value: 30, suffix: "+", label: "منصة تعمل في بيئة الإنتاج" },
      { value: 6, suffix: "+", label: "سنوات من العمل الهندسي الاحترافي" },
      { value: 5, suffix: "+", label: "تكاملات دفع وأنظمة حكومية" },
      { value: 15, suffix: "M+", label: "طلب API شهرياً" },
    ],
    note: "الأرقام تخص أنظمة إنتاجية صممتها أو قُدت تطويرها.",
  },
  work: {
    kicker: "أعمال مختارة",
    title: "دراسات حالة، لا مجرد لقطات شاشة.",
    sub: "المشكلة ← ما بنيته ← التقنيات ← النتيجة. افتح أي بطاقة لترى البنية المعمارية.",
    open: "اقرأ دراسة الحالة",
    visit: "زيارة الموقع",
    labels: {
      problem: "المشكلة",
      solution: "ما بنيته",
      architecture: "أبرز قرارات البنية",
      stack: "التقنيات",
      role: "دوري",
      outcome: "النتيجة",
    },
    imagePlaceholder: "لقطة الشاشة قريباً",
    items: {
      rouqy: {
        title: "منصة روقي للمجوهرات",
        category: "تجارة إلكترونية · متاجر متعددة",
        summary: "نواة تجارية واحدة تشغّل عدة متاجر مجوهرات، لكل متجر كتالوجه وعملية الدفع الخاصة به.",
        problem:
          "عدة علامات مجوهرات تحتاج كل واحدة متجراً خاصاً، وصيانة نسخ برمجية منفصلة تعني أن كل إصلاح وكل ميزة تُنفَّذ خمس مرات.",
        solution:
          "نواة تجارية مشتركة على Laravel مع إعدادات وكتالوج وهوية مستقلة لكل متجر — كل علامة لها نطاقها الخاص، والإدارة تعمل من لوحة واحدة.",
        architecture: [
          "تحديد المتجر حسب النطاق مع عزل الكتالوج والطلبات والإعدادات",
          "مسار دفع موثّق عبر Webhooks مع تنفيذ طلبات آمن من التكرار",
          "إشعارات وتحديثات مخزون عبر الطوابير (Queues)",
        ],
        role: "المهندس الرئيسي للأنظمة الخلفية — البنية، واجهات البرمجة، المدفوعات",
        outcome: "إطلاق المتاجر الجديدة يتم على النواة الحالية بدلاً من بناء جديد.",
        metric: "TODO: مثال «متجر جديد جاهز خلال 3 أيام»",
      },
      zatca: {
        title: "منصة الفوترة الإلكترونية ZATCA",
        category: "SaaS · امتثال حكومي",
        summary: "فوترة متعددة المستأجرين توقّع الفواتير وتُبلّغ عنها وتعتمدها وفق المرحلة الثانية.",
        problem:
          "المنشآت السعودية مطالبة بالربط مع منصة «فاتورة» في المرحلة الثانية — أختام تشفيرية ورموز QR واعتماد لحظي — بدون فريق تقني داخلي.",
        solution:
          "منصة SaaS متعددة المستأجرين؛ كل منشأة تُسجّل شهادتها (CSID) وتُصدر فواتير متوافقة وتتابع حالة الاعتماد والإبلاغ من لوحة واحدة.",
        architecture: [
          "تخزين الشهادات والمفاتيح لكل مستأجر بمعزل عن البقية",
          "توليد XML بصيغة UBL 2.1 مع التجزئة والتوقيع وترميز QR",
          "طابور إرسال آمن لإعادة المحاولة مع سجل تدقيق كامل لكل فاتورة",
        ],
        role: "مصمم الأنظمة الخلفية — المستأجرون، محرك الامتثال، التكاملات",
        outcome: "المستأجرون يصدرون فواتير متوافقة مع المرحلة الثانية بدون التعامل مع واجهات ZATCA مباشرة.",
        metric: "TODO: مثال «عدد المستأجرين · عدد الفواتير المعتمدة»",
      },
      traway: {
        title: "منصة ترَاواي للسفر",
        category: "سفر · تجميع موردين",
        summary: "طيران وفنادق وجولات وتأشيرات وشرائح eSIM — رحلة حجز واحدة فوق موردين متعددين.",
        problem:
          "شركة سفر تريد بيع خمس فئات منتجات، كل فئة تأتي من واجهة مورد مختلفة ببيانات وسلوك أخطاء مختلف.",
        solution:
          "طبقة حجز موحدة تحوّل ردود الموردين إلى نموذج منتج واحد، مع سلة ودفع وسجل طلبات موحّد.",
        architecture: [
          "محوّل (Adapter) لكل مورد خلف عقد حجز موحد",
          "تخزين مؤقت لنتائج البحث لتقليل الطلبات وزمن الاستجابة",
          "تحصيل الدفع فقط بعد تأكيد المورد",
        ],
        role: "قائد الأنظمة الخلفية — التكاملات ومحرك الحجز",
        outcome: "إضافة مورد جديد تعني كتابة محوّل واحد، دون المساس بعملية الدفع.",
        metric: "TODO: أضف رقماً عن الحجوزات أو التحويل",
      },
      academy: {
        title: "منصة الأكاديميات متعددة المستأجرين",
        category: "تقنيات تعليم · SaaS للشركات",
        summary: "كل أكاديمية تحصل على منصة تعليمية بهويتها الخاصة من نفس الشيفرة.",
        problem:
          "أكاديميات التدريب تريد منصة تعليمية بهويتها، لكن تكلفة البناء والاستضافة المخصصة لكل عميل مرتفعة.",
        solution:
          "منصة تعليمية متعددة المستأجرين: دورات وتسجيل ومدفوعات وشهادات، مع هوية لكل مستأجر وأدوار دقيقة للإدارة والمدربين والطلاب.",
        architecture: [
          "عزل المستأجرين على مستوى الاستعلامات مع تخزين مؤقت يراعي المستأجر",
          "مصفوفة أدوار وصلاحيات لكل مستأجر (RBAC)",
          "تكامل بوابة دفع لشراء الدورات",
        ],
        role: "مهندس متكامل — البنية، الصلاحيات، المدفوعات",
        outcome: "الأكاديميات الجديدة تُضاف كمستأجرين، لا كمشاريع جديدة.",
        metric: "TODO: مثال «عدد الأكاديميات المشتركة»",
      },
      zala3ba: {
        title: "ذا اللعبة (Zala3ba)",
        category: "ألعاب · تفاعل لحظي",
        summary: "لعبة أسئلة وتحديات جماعية بجولات ونقاط مباشرة.",
        problem:
          "فكرة لعبة جماعية تحتاج أن تبقى الجولات والنقاط والأدوار متزامنة لحظياً على جوال كل لاعب.",
        solution:
          "واجهات برمجة خلفية مع بث لحظي، بحيث يرى كل جهاز نفس السؤال والمؤقت والنتيجة في نفس اللحظة.",
        architecture: [
          "بث أحداث حالة اللعبة عبر WebSockets",
          "المؤقت والنقاط تُحسب على الخادم لمنع الغش",
          "واجهة برمجة مصممة للجوال يستهلكها تطبيق Flutter",
        ],
        role: "مهندس الأنظمة الخلفية — محرك اللعبة والطبقة اللحظية",
        outcome: "منشورة على Google Play بجلسات لعب جماعية مباشرة.",
        metric: "TODO: مثال عدد التحميلات أو الجلسات المتزامنة",
      },
      marine: {
        title: "منصة الخدمات البحرية",
        category: "سوق إلكتروني · حجوزات",
        summary: "سوق حجوزات لرحلات الغوص والأنشطة البحرية.",
        problem: "مزوّدو الأنشطة البحرية لا يملكون قناة موحدة لنشر الرحلات وإدارة السعة واستقبال الحجوزات.",
        solution:
          "منصة حجوزات متعددة المزوّدين، بلوحات تحكم للمزوّدين وجدولة الرحلات وحدود السعة والدفع الإلكتروني.",
        architecture: [
          "نموذج متعدد المزوّدين بصلاحيات خاصة بكل مزوّد",
          "حجز يراعي السعة لمنع البيع الزائد",
          "واجهة برمجة تخدم لوحة الويب وتطبيق الجوال",
        ],
        role: "مهندس الأنظمة الخلفية — السوق وواجهات الحجز",
        outcome: "منشورة على Google Play وتخدم المزوّدين والعملاء.",
        metric: "TODO: أضف عدد الحجوزات أو المزوّدين",
      },
      erth: {
        title: "إرث الشام العقارية",
        category: "عقارات · عروض",
        summary: "منصة عروض عقارية مع بحث وتصفية واستقبال للطلبات.",
        problem: "مكتب عقاري يحتاج عروضاً سهلة الإدارة وسهلة الوصول للعميل.",
        solution: "منصة عروض بلوحة إدارة وبحث متقدم عن العقارات، وتوجيه الاستفسارات مباشرة لفريق المبيعات.",
        architecture: [
          "فلاتر مفهرسة لبحث سريع",
          "أدوار إدارية للوكلاء والمدراء",
          "صفحات عروض مهيأة لمحركات البحث",
        ],
        role: "مهندس متكامل",
        outcome: "المكتب يدير كامل عروضه أونلاين.",
        metric: "TODO: أضف رقماً عن الطلبات أو الزيارات",
      },
      lawyers: {
        title: "نظام إدارة مكاتب المحاماة",
        category: "SaaS · متعدد المستأجرين",
        summary: "نظام متعدد المستأجرين للمكاتب: القضايا والعملاء والجلسات والفوترة.",
        problem: "مكاتب المحاماة تدير القضايا والمواعيد والفواتير بين جداول بيانات ومحادثات متفرقة.",
        solution: "نظام إدارة قضايا متعدد المستأجرين بعزل كامل لبيانات كل مكتب، وصلاحيات دقيقة للفريق، وفوترة.",
        architecture: [
          "مستأجر لكل مكتب مع عزل صارم للبيانات",
          "صلاحيات دقيقة للشركاء والمحامين والمساعدين",
          "تذكيرات مجدولة للجلسات والمواعيد النهائية",
        ],
        role: "مصمم الأنظمة الخلفية",
        outcome: "المكاتب تدير دورة القضية كاملة من مكان واحد.",
        metric: "TODO: أضف عدد المكاتب أو القضايا",
      },
    },
  },
  skills: {
    kicker: "الأدوات",
    title: "التقنيات التي أعتمد عليها.",
  },
  services: {
    kicker: "الخدمات",
    title: "ماذا أستطيع أن أبني لك.",
    sub: "نطاق عمل واضح بمخرجات محددة — لا ساعات مفتوحة بلا نهاية.",
    whatYouGet: "ما ستحصل عليه",
    cta: "لنتحدث عنها",
    items: [
      {
        id: "backend",
        title: "بنية الأنظمة الخلفية وواجهات البرمجة",
        desc: "واجهات برمجة نظيفة وموثقة يعتمد عليها تطبيق الويب والجوال.",
        bullets: ["تصميم نموذج البيانات وقاعدة البيانات", "REST APIs بإصدارات وتوثيق", "مصادقة وطوابير وتخزين مؤقت بالشكل الصحيح"],
      },
      {
        id: "saas",
        title: "منصات SaaS متعددة المستأجرين",
        desc: "حوّل منتجاً لعميل واحد إلى منصة تبيعها لعملاء كثيرين.",
        bullets: ["استراتيجية عزل المستأجرين", "صلاحيات دقيقة (RBAC)", "الاشتراكات والفوترة"],
      },
      {
        id: "zatca",
        title: "الفوترة الإلكترونية (ZATCA المرحلة الثانية)",
        desc: "فوترة متوافقة مدمجة في نظامك الحالي.",
        bullets: ["تسجيل الشهادة (CSID) والتوقيع", "XML وQR والاعتماد والإبلاغ", "سجل تدقيق ومعالجة إعادة المحاولة"],
      },
      {
        id: "payments",
        title: "تكامل بوابات الدفع",
        desc: "دفع يُحصَّل بشكل صحيح في كل مرة، حتى عند إعادة المحاولة.",
        bullets: ["EdfaPay وبوابات الدفع المحلية", "التحقق من Webhooks ومنع التكرار", "الاسترجاع والمطابقة المالية"],
      },
      {
        id: "devops",
        title: "الأداء وتشغيل الخوادم",
        desc: "استجابة أسرع وخوادم لا تحتاج مراقبتك طوال الوقت.",
        bullets: ["تحليل الاستعلامات والتخزين المؤقت", "إعداد خوادم Linux وCloudPanel", "نشر بدون توقف ونسخ احتياطي"],
      },
    ],
  },
  process: {
    kicker: "طريقة العمل",
    title: "أربع خطوات. بدون صندوق أسود.",
    steps: [
      { title: "الاكتشاف", desc: "نحدد المشكلة التجارية والقيود ومقياس النجاح قبل كتابة أي سطر." },
      { title: "التصميم", desc: "البنية ونموذج البيانات وخطة مرحلية تراجعها وتعتمدها." },
      { title: "البناء على مراحل", desc: "نسخ عاملة كل أسبوع على رابط تجريبي تقدر تجربه بنفسك." },
      { title: "التسليم والدعم", desc: "إطلاق في بيئة الإنتاج، توثيق، تسليم، ودعم بعد الإطلاق." },
    ],
  },
  content: {
    kicker: "التعليم",
    title: "دروس Laravel بالعربي.",
    sub: "أنشر محتوى عملياً عن Laravel على يوتيوب — نفس الأنماط التي أستخدمها في الإنتاج.",
    channel: "زيارة القناة",
    watch: "شاهد",
    videos: [
      // TODO: replace titles with your real video titles and set videoId in src/data/site.ts
      { title: "بناء تطبيق متعدد المستأجرين في Laravel" },
      { title: "الأدوار والصلاحيات بالطريقة الصحيحة" },
      { title: "ربط بوابة دفع مع Webhooks" },
    ],
  },
  testimonials: {
    kicker: "التوصيات",
    title: "عملاء وزملاء.",
    placeholderBadge: "نص مؤقت",
  },
  contact: {
    kicker: "تواصل",
    title: "عندك منصة تبي تبنيها؟ خلنا نتكلم.",
    sub: "احكِ لي عن مشروعك، وأرد عليك خلال 24 ساعة بأسئلة أو خطوة تالية واضحة.",
    form: {
      name: "الاسم",
      email: "البريد الإلكتروني",
      projectType: "نوع المشروع",
      budget: "الميزانية التقريبية",
      message: "تفاصيل المشروع",
      messageHint: "ماذا تبني، وكيف يبدو النجاح بالنسبة لك؟",
      submit: "أرسل الرسالة",
      sending: "جارٍ الإرسال…",
      success: "شكراً — وصلتني رسالتك، وسأرد عليك خلال 24 ساعة.",
      error: "حدث خطأ أثناء الإرسال. راسلني مباشرة عبر البريد أو واتساب.",
      choose: "اختر",
      projectTypes: [
        "منصة SaaS جديدة",
        "أنظمة خلفية / API لتطبيق",
        "ربط الفوترة الإلكترونية ZATCA",
        "ربط بوابة دفع",
        "أداء / تشغيل خوادم",
        "شيء آخر",
      ],
      budgets: ["أقل من 2,000$", "2,000$ – 5,000$", "5,000$ – 15,000$", "أكثر من 15,000$", "لم أحدد بعد"],
      errors: {
        name: "فضلاً اكتب اسمك.",
        email: "فضلاً اكتب بريداً إلكترونياً صحيحاً.",
        projectType: "فضلاً اختر نوع المشروع.",
        budget: "فضلاً اختر الميزانية التقريبية.",
        message: "فضلاً اكتب 20 حرفاً على الأقل.",
      },
    },
    direct: "أو تواصل معي مباشرة",
    whatsapp: "واتساب",
    email: "البريد",
    linkedin: "لينكدإن",
    cv: "تحميل السيرة الذاتية",
  },
  footer: {
    rights: "جميع الحقوق محفوظة.",
    built: "مبني بـ React وVite وTailwind.",
    top: "العودة للأعلى",
  },
};

export const dictionary = { ar, en } as const;
