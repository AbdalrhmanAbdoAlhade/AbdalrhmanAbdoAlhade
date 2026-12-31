import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Link2,
  Mail,
  X,
} from 'lucide-react';
import { ProjectArtwork } from './ProjectArtwork';
import { SocialIcon } from './TechBrandIcons';
import { Language, PROFILE, ProjectItem, UI_COPY } from '../data/portfolioData';
import { hapticLight, hapticSuccess, hapticWarning } from '../lib/haptics';

function buildCaseStudy(project: ProjectItem, lang: Language) {
  const haystack = `${project.title} ${project.fullDescription} ${project.stack.join(' ')}`.toLowerCase();
  const isSaas = /saas|erp|multi-tenant|متعدد المستأجرين/.test(haystack);
  const isZatca = /zatca|الفوترة/.test(haystack);
  const isPayment = /edfapay|mada|دفع|checkout|payment/.test(haystack);
  const isLogistics = /logistics|لوجست|شحن|aramex|smsa|gefco/.test(haystack);
  const isMobile = project.platformType === 'mobile' || project.platformType === 'both';
  const stackLine = project.stack.slice(0, 4).join(' · ');

  if (lang === 'ar') {
    const challenge = isSaas
      ? 'إدارة عدة شركات ومستخدمين بصلاحيات مختلفة مع ضمان عزل كامل للبيانات وسلامة العمليات الحساسة دون تضارب.'
      : isZatca || isPayment
      ? 'تحقيق الامتثال الكامل لمتطلبات الفوترة الإلكترونية وبوابات الدفع مع ضمان عدم تكرار المعاملات أو فقدان سجلات الطلبات.'
      : isLogistics
      ? 'تنظيم تدفق العمليات والطلبات وتحديث حالة الشحنات والمهام بشكل فوري عبر واجهة سهلة وواضحة.'
      : isMobile
      ? 'تقديم تجربة استخدام سريعة ومتجاوبة لتطبيق جوال يعتمد على واجهات برمجة مستقرة وتحديثات وإشعارات لحظية.'
      : 'تحويل متطلبات العمل إلى منصة ويب متكاملة وسريعة الاستجابة يسهل إدارتها وتوسيعها مستقبلاً.';

    const architecture = `بُني الحل باستخدام ${stackLine || 'Laravel و React و MySQL'} مع فصل واضح بين منطق الأعمال وواجهة المستخدم${
      isSaas ? '، وتطبيق عزل المستأجرين وصلاحيات RBAC دقيقة' : ''
    }${isPayment ? '، وتكامل آمن مع بوابات الدفع' : ''}${
      isZatca ? '، وتجهيز مسارات الربط مع هيئة الزكاة ZATCA' : ''
    }${isMobile ? '، وواجهات REST API موثوقة تخدم تطبيق الجوال' : ''}.`;

    const result = project.liveUrl
      ? project.isPlayStore
        ? 'تطبيق منشور ومتاح للاستخدام الفعلي على متجر Google Play بأداء مستقر وتجربة جاهزة للتوسع.'
        : 'منصة عاملة في بيئة الإنتاج الفعلي وتخدم المستخدمين عبر بنية مستقرة وقابلة للتطوير المستمر.'
      : 'بنية برمجية متكاملة وجاهزة للإطلاق والنشر الإنتاجي مع توثيق واضح وسهولة في الصيانة والتوسع.';

    return { challenge, architecture, result };
  }

  const challenge = isSaas
    ? 'Serving multiple organizations and roles from one platform while guaranteeing strict tenant isolation and conflict-free workflows.'
    : isZatca || isPayment
    ? 'Meeting strict e-invoicing compliance and payment reliability requirements with idempotent requests and verifiable audit records.'
    : isLogistics
    ? 'Coordinating operational workflows, dispatch steps, and live status visibility through a clear, low-friction interface.'
    : isMobile
    ? 'Powering a responsive mobile experience backed by resilient APIs, fast payload delivery, and timely notifications.'
    : 'Turning operational requirements into a clean, responsive web platform that remains easy to maintain and extend.';

  const architecture = `Engineered with ${stackLine || 'Laravel, React, and MySQL'} separating business rules from presentation${
    isSaas ? ', enforcing tenant isolation and granular RBAC policies' : ''
  }${isPayment ? ', integrating secure payment gateway callbacks' : ''}${
    isZatca ? ', and automating ZATCA Phase 2 invoice reporting' : ''
  }${isMobile ? ', with versioned REST endpoints powering mobile clients' : ''}.`;

  const result = project.liveUrl
    ? project.isPlayStore
      ? 'Published and operating live on Google Play with dependable backend services ready for ongoing user growth.'
      : 'Shipped to production on a stable, maintainable foundation serving active users across devices.'
    : 'Completed as a production-ready architecture with clean boundaries, documentation, and clear scaling paths.';

  return { challenge, architecture, result };
}

interface ProjectModalProps {
  project: ProjectItem | null;
  lang: Language;
  currentIndex?: number;
  totalCount?: number;
  onPrev?: () => void;
  onNext?: () => void;
  onClose: () => void;
  onDiscussProject: (project: ProjectItem) => void;
}

export function ProjectModal({
  project,
  lang,
  currentIndex,
  totalCount,
  onPrev,
  onNext,
  onClose,
  onDiscussProject,
}: ProjectModalProps) {
  const copy = UI_COPY[lang];
  const [imgIndex, setImgIndex] = useState(0);
  const [linkCopied, setLinkCopied] = useState(false);

  useEffect(() => {
    setImgIndex(0);
    setLinkCopied(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        if (lang === 'ar' && onPrev) onPrev();
        else if (lang !== 'ar' && onNext) onNext();
      } else if (e.key === 'ArrowLeft') {
        if (lang === 'ar' && onNext) onNext();
        else if (lang !== 'ar' && onPrev) onPrev();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, lang, onClose, onPrev, onNext]);

  const caseStudy = useMemo(
    () => (project ? buildCaseStudy(project, lang) : null),
    [project, lang]
  );

  if (!project || !caseStudy) return null;

  const handleCopyDirectLink = async () => {
    try {
      const shareUrl = `${window.location.origin}${window.location.pathname}#project/${encodeURIComponent(project.id)}`;
      await navigator.clipboard.writeText(shareUrl);
      hapticSuccess();
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2000);
    } catch {
      hapticWarning();
    }
  };

  const PrevIcon = lang === 'ar' ? ArrowRight : ArrowLeft;
  const NextIcon = lang === 'ar' ? ArrowLeft : ArrowRight;
  const showPager = Boolean(onPrev && onNext && totalCount && totalCount > 1);

  const category = lang === 'ar' ? project.categoryAr : project.category;
  const duration = lang === 'ar' ? project.durationLabelAr : project.durationLabel;
  const candidates = [project.imageUrl, project.mockupUrl].filter((u): u is string => Boolean(u));
  const activeSrc = candidates[imgIndex];
  const paragraphs = (project.fullDescription || project.summary)
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center safe-modal-frame bg-black/84 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="w-full max-w-3xl max-h-[calc(100dvh-1.5rem-env(safe-area-inset-top,0px)-env(safe-area-inset-bottom,0px))] flex flex-col rounded-2xl bg-[#121214] border border-[#F7F5F0]/14 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-56 sm:h-72 overflow-hidden shrink-0 bg-[#0A0A0B]">
          {activeSrc ? (
            <img
              src={activeSrc}
              alt={project.title}
              referrerPolicy="no-referrer"
              onError={() => setImgIndex((prev) => prev + 1)}
              className="w-full h-full object-cover"
            />
          ) : (
            <ProjectArtwork id={project.artworkId} />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-[#121214] via-black/45 to-transparent" />

          <div className="absolute top-4 end-4 flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyDirectLink}
              aria-label={lang === 'ar' ? 'نسخ رابط المشروع' : 'Copy direct project link'}
              title={lang === 'ar' ? 'نسخ رابط المشروع' : 'Copy direct link'}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full bg-black/65 hover:bg-[#141416] text-[#F7F5F0] border border-[#F7F5F0]/20 text-[11px] font-mono transition-colors cursor-pointer"
            >
              {linkCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#4ADE80]" />
                  <span>{lang === 'ar' ? 'تم النسخ' : 'Copied'}</span>
                </>
              ) : (
                <>
                  <Link2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{lang === 'ar' ? 'نسخ الرابط' : 'Copy link'}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                hapticLight();
                onClose();
              }}
              aria-label={copy.projects.close}
              className="w-9 h-9 rounded-full bg-black/65 hover:bg-[#D63A2E] text-[#F7F5F0] border border-[#F7F5F0]/20 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="absolute bottom-4 inset-x-6">
            <div className="text-[11.5px] font-mono text-[#D4D1C8] mb-1">
              <span>{category}</span>
              <span aria-hidden="true"> · </span>
              <span className="tabular-nums">{project.year}</span>
              <span aria-hidden="true"> · </span>
              <span>{duration}</span>
            </div>
            <h3
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-normal text-[#F7F5F0]"
            >
              {project.title}
            </h3>
          </div>
        </div>

        <div className="p-6 sm:p-7 space-y-6 overflow-y-auto editorial-scroll">
          {/* Structured Case Study Breakdown: Challenge / Architecture / Result */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pb-6 border-b border-[#F7F5F0]/10">
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#D63A2E] mb-2">
                01 · {lang === 'ar' ? 'التحدي' : 'Challenge'}
              </p>
              <p className="text-[13.5px] text-[#E7E5DE] leading-relaxed">
                {caseStudy.challenge}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#D63A2E] mb-2">
                02 · {lang === 'ar' ? 'المعمارية والحل' : 'Architecture'}
              </p>
              <p className="text-[13.5px] text-[#E7E5DE] leading-relaxed">
                {caseStudy.architecture}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#D63A2E] mb-2">
                03 · {lang === 'ar' ? 'النتيجة' : 'Result'}
              </p>
              <p className="text-[13.5px] text-[#E7E5DE] leading-relaxed">
                {caseStudy.result}
              </p>
            </div>
          </div>

          {/* Full Project Overview */}
          {paragraphs.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9E9C96]">
                {copy.projects.caseStudy}
              </h4>
              {paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="text-[14px] text-[#C7C5BF] leading-relaxed whitespace-pre-line"
                >
                  {para}
                </p>
              ))}
            </div>
          )}

          {/* Stack & Action Row */}
          <div className="pt-5 border-t border-[#F7F5F0]/10 flex flex-wrap items-center justify-between gap-4">
            <div className="text-[12px] text-[#9E9C96]">
              <span className="text-[#F7F5F0] font-medium">{copy.projects.stackUsed}: </span>
              <span>{project.stack.join(' · ')}</span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  hapticLight();
                  onDiscussProject(project);
                }}
                className="px-4 py-2 rounded-full border border-[#F7F5F0]/18 hover:border-[#D63A2E] text-xs font-medium text-[#F7F5F0] transition-colors cursor-pointer"
              >
                {lang === 'ar' ? 'اطلب مشروعاً مشابهاً' : 'Discuss similar project'}
              </button>

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#F7F5F0]/18 hover:border-[#D63A2E] text-xs font-medium text-[#F7F5F0] transition-colors"
                >
                  <SocialIcon name="github" className="w-3.5 h-3.5" />
                  <span>{copy.projects.viewGithub}</span>
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#D63A2E] hover:bg-[#E54A3D] text-[#F7F5F0] text-xs font-medium transition-colors"
                >
                  <span>
                    {project.isPlayStore ? copy.projects.viewPlayStore : copy.projects.visitLive}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Prev / Next Project Navigation Bar */}
          {showPager && (
            <div className="pt-4 border-t border-[#F7F5F0]/10 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  hapticLight();
                  onPrev?.();
                }}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#F7F5F0]/14 hover:border-[#D63A2E] text-[12px] text-[#E7E5DE] hover:text-[#F7F5F0] transition-colors cursor-pointer"
              >
                <PrevIcon className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'المشروع السابق' : 'Previous'}</span>
              </button>

              {typeof currentIndex === 'number' && typeof totalCount === 'number' && (
                <span className="font-mono text-[11px] text-[#9E9C96] tabular-nums">
                  {String(currentIndex + 1).padStart(2, '0')} / {String(totalCount).padStart(2, '0')}
                </span>
              )}

              <button
                type="button"
                onClick={() => {
                  hapticLight();
                  onNext?.();
                }}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#F7F5F0]/14 hover:border-[#D63A2E] text-[12px] text-[#E7E5DE] hover:text-[#F7F5F0] transition-colors cursor-pointer"
              >
                <span>{lang === 'ar' ? 'المشروع التالي' : 'Next'}</span>
                <NextIcon className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const SCOPE_OPTIONS: Array<{ id: string; en: string; ar: string }> = [
  { id: 'saas', en: 'Multi-Tenant SaaS / ERP', ar: 'منصة SaaS أو نظام ERP' },
  { id: 'api', en: 'Backend & REST APIs', ar: 'خوادم وواجهات REST API' },
  { id: 'fullstack', en: 'Full-Stack Web Platform', ar: 'منصة ويب متكاملة' },
  { id: 'zatca', en: 'ZATCA & Payments Integration', ar: 'فوترة ZATCA وبوابات الدفع' },
  { id: 'mobile', en: 'Mobile App Backend', ar: 'خلفية تطبيقات الجوال' },
  { id: 'devops', en: 'Scaling, Docker & Audit', ar: 'تحسين الأداء و Docker' },
];

const BUDGET_OPTIONS: Array<{ id: string; en: string; ar: string }> = [
  { id: 'under-1500', en: 'Under $1,500', ar: 'أقل من 1,500$' },
  { id: '1500-4000', en: '$1,500 – $4,000', ar: '1,500$ – 4,000$' },
  { id: '4000-10000', en: '$4,000 – $10,000', ar: '4,000$ – 10,000$' },
  { id: '10000-plus', en: '$10,000+', ar: 'أكثر من 10,000$' },
  { id: 'undecided', en: 'Let’s discuss scope', ar: 'حسب نطاق العمل' },
];

const TIMELINE_OPTIONS: Array<{ id: string; en: string; ar: string }> = [
  { id: 'asap', en: 'Urgent (2–4 weeks)', ar: 'عاجل (2–4 أسابيع)' },
  { id: '1-2m', en: '1–2 months', ar: 'شهر إلى شهرين' },
  { id: '3m-plus', en: '3+ months', ar: '3 أشهر أو أكثر' },
  { id: 'flexible', en: 'Flexible', ar: 'مرن' },
];

interface ContactModalProps {
  open: boolean;
  lang: Language;
  initialSubject?: string;
  initialScopes?: string[];
  onClose: () => void;
}

export function ContactModal({
  open,
  lang,
  initialSubject = '',
  initialScopes = [],
  onClose,
}: ContactModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedScopes, setSelectedScopes] = useState<string[]>([]);
  const [budget, setBudget] = useState<string>('1500-4000');
  const [timeline, setTimeline] = useState<string>('1-2m');
  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    setStep(1);
    setSelectedScopes(initialScopes.length > 0 ? initialScopes : []);
    if (initialSubject) {
      setMessage(
        lang === 'ar'
          ? `مرحباً عبدالرحمن، أرغب في بناء مشروع مشابه لـ ${initialSubject}.`
          : `Hi Abdalrhman, I'd like to build a project similar to ${initialSubject}.`
      );
    }
  }, [open, initialSubject, initialScopes, lang]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const toggleScope = (id: string) => {
    setSelectedScopes((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const scopeLabels = selectedScopes
    .map((id) => {
      const found = SCOPE_OPTIONS.find((s) => s.id === id);
      return found ? (lang === 'ar' ? found.ar : found.en) : id;
    })
    .join(lang === 'ar' ? '، ' : ', ');

  const budgetLabel = (() => {
    const found = BUDGET_OPTIONS.find((b) => b.id === budget);
    return found ? (lang === 'ar' ? found.ar : found.en) : budget;
  })();

  const timelineLabel = (() => {
    const found = TIMELINE_OPTIONS.find((t) => t.id === timeline);
    return found ? (lang === 'ar' ? found.ar : found.en) : timeline;
  })();

  const formattedBrief =
    lang === 'ar'
      ? [
          `مرحباً عبدالرحمن،`,
          name.trim() ? `الاسم: ${name.trim()}` : '',
          contactInfo.trim() ? `التواصل: ${contactInfo.trim()}` : '',
          `نطاق المشروع: ${scopeLabels || 'غير محدد'}`,
          `الميزانية المتوقعة: ${budgetLabel}`,
          `المدة المستهدفة: ${timelineLabel}`,
          message.trim() ? `\nالتفاصيل:\n${message.trim()}` : '',
        ]
          .filter(Boolean)
          .join('\n')
      : [
          `Hi Abdalrhman,`,
          name.trim() ? `Name: ${name.trim()}` : '',
          contactInfo.trim() ? `Contact: ${contactInfo.trim()}` : '',
          `Scope: ${scopeLabels || 'To be discussed'}`,
          `Estimated Budget: ${budgetLabel}`,
          `Target Timeline: ${timelineLabel}`,
          message.trim() ? `\nProject Details:\n${message.trim()}` : '',
        ]
          .filter(Boolean)
          .join('\n');

  const whatsappUrl = `${PROFILE.whatsapp}?text=${encodeURIComponent(formattedBrief)}`;
  const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    lang === 'ar'
      ? `استفسار مشروع جديد${name.trim() ? ` — ${name.trim()}` : ''}`
      : `New Project Inquiry${name.trim() ? ` — ${name.trim()}` : ''}`
  )}&body=${encodeURIComponent(formattedBrief)}`;

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      hapticSuccess();
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      hapticWarning();
    }
  };

  const stepLabels =
    lang === 'ar'
      ? ['01 النطاق', '02 الميزانية والوقت', '03 التفاصيل والإرسال']
      : ['01 Scope', '02 Budget & Time', '03 Brief & Send'];

  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;
  const NextIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center safe-modal-frame bg-black/84 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
    >
      <div
        className="w-full max-w-2xl max-h-[calc(100dvh-1.5rem-env(safe-area-inset-top,0px)-env(safe-area-inset-bottom,0px))] flex flex-col rounded-2xl bg-[#121214] border border-[#F7F5F0]/14 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header & Step Progress */}
        <div className="px-6 sm:px-8 pt-6 pb-5 border-b border-[#F7F5F0]/10 shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3
                id="inquiry-modal-title"
                className="font-display text-2xl sm:text-3xl font-normal text-[#F7F5F0]"
              >
                {lang === 'ar' ? 'ابدأ مشروعك القادم' : 'Start a Project'}
              </h3>
              <p className="text-[13px] text-[#9E9C96] mt-1">
                {lang === 'ar'
                  ? 'حدد نطاق المشروع وسأستلم ملخصاً جاهزاً مباشرة عبر واتساب أو البريد.'
                  : 'Outline your scope and jump straight to WhatsApp or email with a ready-made brief.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                hapticLight();
                onClose();
              }}
              aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
              className="w-9 h-9 rounded-full bg-[#F7F5F0]/[0.06] hover:bg-[#D63A2E] text-[#F7F5F0] flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-5 flex items-center gap-3 sm:gap-5">
            {stepLabels.map((label, idx) => {
              const s = (idx + 1) as 1 | 2 | 3;
              const isCurrent = step === s;
              const isDone = step > s;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    hapticLight();
                    setStep(s);
                  }}
                  className={`flex-1 text-start pb-2 border-b-2 font-mono text-[11px] whitespace-nowrap truncate transition-colors cursor-pointer ${
                    isCurrent
                      ? 'border-[#D63A2E] text-[#F7F5F0]'
                      : isDone
                      ? 'border-[#D63A2E]/45 text-[#D4D1C8]'
                      : 'border-[#F7F5F0]/10 text-[#7E7C76]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 overflow-y-auto editorial-scroll flex-1">
          {step === 1 && (
            <div key="step-1" className="step-enter space-y-5">
              <p className="font-display text-xl text-[#F7F5F0]">
                {lang === 'ar'
                  ? 'ما الذي تحتاج لبنائه؟ (يمكنك اختيار أكثر من خيار)'
                  : 'What are you looking to build?'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SCOPE_OPTIONS.map((opt) => {
                  const selected = selectedScopes.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        hapticLight();
                        toggleScope(opt.id);
                      }}
                      className={`flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border text-start text-[13.5px] transition-all cursor-pointer ${
                        selected
                          ? 'bg-[#D63A2E]/14 border-[#D63A2E] text-[#F7F5F0]'
                          : 'bg-[#0A0A0B] border-[#F7F5F0]/12 text-[#D4D1C8] hover:border-[#F7F5F0]/35'
                      }`}
                    >
                      <span>{lang === 'ar' ? opt.ar : opt.en}</span>
                      <span
                        className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                          selected
                            ? 'bg-[#D63A2E] border-[#D63A2E] text-[#F7F5F0]'
                            : 'border-[#F7F5F0]/25'
                        }`}
                      >
                        {selected && <Check className="w-2.5 h-2.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div key="step-2" className="step-enter space-y-6">
              <div className="space-y-3">
                <p className="font-display text-xl text-[#F7F5F0]">
                  {lang === 'ar' ? 'الميزانية التقديرية' : 'Estimated budget'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {BUDGET_OPTIONS.map((opt) => {
                    const active = budget === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          hapticLight();
                          setBudget(opt.id);
                        }}
                        className={`px-4 py-3 rounded-xl border text-start text-[13.5px] transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#D63A2E]/14 border-[#D63A2E] text-[#F7F5F0]'
                            : 'bg-[#0A0A0B] border-[#F7F5F0]/12 text-[#D4D1C8] hover:border-[#F7F5F0]/35'
                        }`}
                      >
                        {lang === 'ar' ? opt.ar : opt.en}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3">
                <p className="font-display text-xl text-[#F7F5F0]">
                  {lang === 'ar' ? 'الجدول الزمني المستهدف' : 'Target timeline'}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {TIMELINE_OPTIONS.map((opt) => {
                    const active = timeline === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          hapticLight();
                          setTimeline(opt.id);
                        }}
                        className={`px-3.5 py-2.5 rounded-xl border text-center text-[12.5px] transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#D63A2E]/14 border-[#D63A2E] text-[#F7F5F0]'
                            : 'bg-[#0A0A0B] border-[#F7F5F0]/12 text-[#D4D1C8] hover:border-[#F7F5F0]/35'
                        }`}
                      >
                        {lang === 'ar' ? opt.ar : opt.en}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div key="step-3" className="step-enter space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="inq-name" className="block text-xs text-[#D4D1C8] mb-1.5">
                    {lang === 'ar' ? 'اسمك' : 'Your name'}
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={lang === 'ar' ? 'مثال: عمر حسن' : 'e.g. Omar Hassan'}
                    className="w-full rounded-lg bg-[#0A0A0B] border border-[#F7F5F0]/12 focus:border-[#D63A2E] px-3.5 py-2.5 text-sm text-[#F7F5F0] placeholder-[#7E7C76] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="inq-contact" className="block text-xs text-[#D4D1C8] mb-1.5">
                    {lang === 'ar' ? 'البريد أو رقم الجوال' : 'Email or phone'}
                  </label>
                  <input
                    id="inq-contact"
                    type="text"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder={lang === 'ar' ? 'you@company.com أو +20...' : 'you@company.com'}
                    className="w-full rounded-lg bg-[#0A0A0B] border border-[#F7F5F0]/12 focus:border-[#D63A2E] px-3.5 py-2.5 text-sm text-[#F7F5F0] placeholder-[#7E7C76] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="inq-message" className="block text-xs text-[#D4D1C8] mb-1.5">
                  {lang === 'ar' ? 'نبذة مختصرة عن المشروع' : 'Brief project overview'}
                </label>
                <textarea
                  id="inq-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    lang === 'ar'
                      ? 'أخبرني عن الفكرة والأهداف أو أي روابط مرجعية...'
                      : 'Share goals, key features, or any reference links...'
                  }
                  className="w-full rounded-lg bg-[#0A0A0B] border border-[#F7F5F0]/12 focus:border-[#D63A2E] px-3.5 py-2.5 text-sm text-[#F7F5F0] placeholder-[#7E7C76] focus:outline-none resize-none"
                />
              </div>

              {/* Compact Summary Before Handoff */}
              <div className="pt-3 border-t border-[#F7F5F0]/10 text-[12px] text-[#9E9C96] flex flex-wrap gap-x-4 gap-y-1">
                <span>
                  <strong className="text-[#F7F5F0] font-medium">
                    {lang === 'ar' ? 'النطاق:' : 'Scope:'}
                  </strong>{' '}
                  {scopeLabels || (lang === 'ar' ? 'غير محدد' : 'Open')}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  <strong className="text-[#F7F5F0] font-medium">
                    {lang === 'ar' ? 'الميزانية:' : 'Budget:'}
                  </strong>{' '}
                  {budgetLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  <strong className="text-[#F7F5F0] font-medium">
                    {lang === 'ar' ? 'المدة:' : 'Timeline:'}
                  </strong>{' '}
                  {timelineLabel}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 sm:px-8 py-4 bg-[#0D0D0F] border-t border-[#F7F5F0]/10 flex flex-wrap items-center justify-between gap-3 shrink-0">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => {
                hapticLight();
                setStep((s) => (s - 1) as 1 | 2 | 3);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#F7F5F0]/15 text-xs text-[#D4D1C8] hover:text-[#F7F5F0] cursor-pointer"
            >
              <BackIcon className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'السابق' : 'Back'}</span>
            </button>
          ) : (
            <a
              href={PROFILE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#9E9C96] hover:text-[#F7F5F0] transition-colors"
            >
              {lang === 'ar' ? 'تخطي وراسلني مباشرة ↗' : 'Skip to direct WhatsApp ↗'}
            </a>
          )}

          {step < 3 ? (
            <button
              type="button"
              onClick={() => {
                hapticLight();
                setStep((s) => (s + 1) as 1 | 2 | 3);
              }}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#D63A2E] hover:bg-[#E54A3D] text-[#F7F5F0] text-xs font-medium cursor-pointer transition-colors"
            >
              <span>{lang === 'ar' ? 'التالي' : 'Continue'}</span>
              <NextIcon className="w-3.5 h-3.5" />
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyBrief}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full border border-[#F7F5F0]/16 text-xs text-[#D4D1C8] hover:text-[#F7F5F0] cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#4ADE80]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? (lang === 'ar' ? 'تم النسخ' : 'Copied') : (lang === 'ar' ? 'نسخ' : 'Copy')}</span>
              </button>

              <a
                href={mailtoUrl}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#F7F5F0]/16 hover:border-[#D63A2E] text-xs text-[#F7F5F0] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'إرسال بالبريد' : 'Email'}</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D63A2E] hover:bg-[#E54A3D] text-[#F7F5F0] text-xs font-medium transition-colors"
              >
                <SocialIcon name="whatsapp" className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'إرسال عبر واتساب' : 'Send via WhatsApp'}</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
