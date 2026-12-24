import React, { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Language, PROFILE, SERVICES } from '../data/portfolioData';
import { PORTFOLIO_FAQS } from '../data/extraSectionsData';

interface DialogueFooterSlideProps {
  lang: Language;
  onOpenContact: () => void;
  onOpenArchive: () => void;
  onOpenCv: () => void;
  onBackToTop: () => void;
}

export function DialogueFooterSlide({
  lang,
  onOpenContact,
  onOpenArchive,
  onOpenCv,
  onBackToTop,
}: DialogueFooterSlideProps) {
  const [copied, setCopied] = useState(false);
  const [cairoTime, setCairoTime] = useState('');
  const [openFaqId, setOpenFaqId] = useState<string | null>(PORTFOLIO_FAQS[0].id);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Africa/Cairo',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setCairoTime(formatted);
      } catch {
        setCairoTime('');
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      aria-label={lang === 'ar' ? 'تواصل معي' : 'Contact and footer'}
      className="w-full min-h-[100svh] flex flex-col bg-[#0A0A0B]"
    >
      {/* Top Half: Warm Cream Editorial Dialogue Outro */}
      <div className="relative bg-[#F4F0E8] text-[#141416] pt-28 sm:pt-32 pb-16 sm:pb-20 px-5 sm:px-10 lg:px-16 flex-1 flex items-center">
        <div className="w-full max-w-[1360px] mx-auto editorial-reveal">
          <div className="max-w-[780px]">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5B5954] mb-4">
              <span className="text-[#D63A2E]">05</span> —{' '}
              {lang === 'ar' ? 'الحوار' : 'The Dialogue'}
            </p>

            <h2 className="font-display font-normal text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.03] tracking-[-0.03em] text-[#141416] text-balance mb-5">
              {lang === 'ar' ? (
                <>
                  ابنِ منصة رقمية{' '}
                  <em className="italic text-[#D63A2E] font-normal">يعتمد عليها الجميع.</em>
                </>
              ) : (
                <>
                  Build a platform{' '}
                  <em className="italic text-[#D63A2E] font-normal">people rely on.</em>
                </>
              )}
            </h2>

            <p className="text-[15.5px] sm:text-[17.5px] leading-[1.65] text-[#3F3E3B] max-w-[600px] mb-9">
              {lang === 'ar'
                ? 'سواء كنت تطلق نظام SaaS جديداً، أو تبحث عن مهندس خلفية لبناء واجهات API قابلة للتوسع، أو تربط بوابات الدفع والفوترة الإلكترونية ZATCA—شاركني تفاصيل مشروعك ولنبدأ.'
                : "Whether you're launching a multi-tenant SaaS product, scaling backend APIs, or integrating ZATCA e-invoicing and payments—share your scope and let's talk."}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenContact}
                className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#111113] hover:bg-[#D63A2E] text-[#FAF7F2] text-[13px] font-medium uppercase tracking-[0.06em] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(214,58,46,0.35)] cursor-pointer"
              >
                <span>{lang === 'ar' ? 'ابدأ مشروعك' : 'Start a Project'}</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  {lang === 'ar' ? '←' : '→'}
                </span>
              </button>

              {/* Expandable Q&A Capabilities Card */}
              <details className="editorial-qa relative">
                <summary className="inline-flex items-center gap-3 px-6 py-4 rounded-full border border-[#141416]/20 hover:border-[#141416]/45 text-[13px] font-medium text-[#141416] cursor-pointer transition-colors bg-[#FAF7F2]/60">
                  <span>
                    {lang === 'ar' ? 'ما الذي يمكننا بناؤه معاً؟' : 'What can we build together?'}
                  </span>
                  <span
                    aria-hidden="true"
                    className="qa-plus-icon text-[#D63A2E] text-base leading-none transition-transform duration-200"
                  >
                    +
                  </span>
                </summary>
                <div className="mt-3 p-5 rounded-xl bg-[#141416] text-[#F7F5F0] border border-[#F7F5F0]/12 shadow-2xl max-w-[460px] space-y-2.5 text-[13px] leading-relaxed">
                  {SERVICES.map((svc) => (
                    <p key={svc.id} className="text-[#D4D1C8]">
                      <strong className="text-[#F7F5F0] font-semibold">
                        {lang === 'ar' ? svc.titleAr : svc.title}
                      </strong>{' '}
                      — {lang === 'ar' ? svc.detailsAr : svc.details}
                    </p>
                  ))}
                </div>
              </details>
            </div>
          </div>

          {/* Hairline Editorial FAQ Accordion */}
          <div className="mt-14 pt-10 border-t border-[#141416]/12 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 lg:gap-12">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5B5954]">
                {lang === 'ar' ? 'أسئلة شائعة' : 'Common Questions'}
              </p>
              <p className="text-[13px] text-[#5B5954] mt-2 leading-relaxed max-w-[240px]">
                {lang === 'ar'
                  ? 'إجابات سريعة حول التفرغ، المدة، وطريقة التعاون.'
                  : 'Quick answers on availability, timelines, and working together.'}
              </p>
            </div>

            <div className="divide-y divide-[#141416]/12 border-t border-b border-[#141416]/12">
              {PORTFOLIO_FAQS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="w-full py-4 flex items-center justify-between gap-4 text-start cursor-pointer group"
                    >
                      <span className="font-display text-[17px] sm:text-[19px] text-[#141416] group-hover:text-[#D63A2E] transition-colors">
                        {lang === 'ar' ? item.questionAr : item.questionEn}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`text-lg text-[#D63A2E] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-45' : ''
                        }`}
                      >
                        +
                      </span>
                    </button>
                    <div className="roles-reveal" data-open={isOpen}>
                      <div>
                        <p className="pb-4 text-[14px] leading-[1.68] text-[#3F3E3B] max-w-[680px]">
                          {lang === 'ar' ? item.answerAr : item.answerEn}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Half: Black Architectural Footer (Shimmering Beam CTA) */}
      <footer className="bg-[#0A0A0B] text-[#F7F5F0] pt-14 sm:pt-16 pb-24 lg:pb-9 px-5 sm:px-10 lg:px-16 border-t border-[#F7F5F0]/10">
        <div className="w-full max-w-[1360px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.35fr] gap-12 lg:gap-20 mb-14">
            {/* Brand Column */}
            <div className="flex flex-col items-start">
              <h2 className="font-display font-semibold text-[clamp(1.9rem,3.4vw,3.1rem)] leading-[1.06] tracking-[-0.02em] text-[#F7F5F0] uppercase">
                {lang === 'ar' ? PROFILE.nameAr : 'Abdalrhman AbdoAlhade'}
              </h2>
              <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#9E9C96] mt-2 mb-3">
                {lang === 'ar' ? 'مهندس برمجيات أول Full-Stack' : 'Senior Full-Stack Engineer'}
              </p>
              <p className="text-[13px] text-[#9E9C96] mb-7">
                {lang === 'ar'
                  ? 'مقرنا مصر — نعمل مع عملاء حول العالم'
                  : 'Based in Egypt — Working Worldwide'}
              </p>

              {/* Animated Shimmering Border CTA Button */}
              <button
                type="button"
                onClick={onOpenContact}
                className="group relative inline-flex items-center justify-center p-[2px] rounded-full overflow-hidden bg-[#F7F5F0]/10 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(214,58,46,0.28)] transition-all cursor-pointer"
              >
                <span aria-hidden="true" className="shimmer-beam-track" />
                <span className="relative z-10 inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#141416] group-hover:bg-[#050506] text-[#FAF7F2] text-[13px] font-medium uppercase tracking-[0.06em] transition-colors">
                  <span>{lang === 'ar' ? 'ابدأ مشروعك' : 'Start a Project'}</span>
                  <span
                    aria-hidden="true"
                    className="text-[#D63A2E] transition-transform duration-200 group-hover:translate-x-1"
                  >
                    {lang === 'ar' ? '←' : '→'}
                  </span>
                </span>
              </button>
            </div>

            {/* Structured 3-Column Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7E7C76] font-semibold mb-4">
                  {lang === 'ar' ? 'التواصل المباشر' : 'Direct Contact'}
                </h3>
                <ul className="space-y-3 text-[13px]">
                  <li>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#6E6C66] mb-0.5">
                      Email
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 text-[#F7F5F0] hover:text-[#D63A2E] transition-colors cursor-pointer"
                    >
                      <span>{PROFILE.email}</span>
                      {copied ? (
                        <Check className="w-3.5 h-3.5 text-[#4ADE80]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 opacity-60" />
                      )}
                    </button>
                  </li>
                  <li>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#6E6C66] mb-0.5">
                      {lang === 'ar' ? 'واتساب' : 'WhatsApp'}
                    </span>
                    <a
                      href={PROFILE.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#F7F5F0] hover:text-[#D63A2E] transition-colors tabular-nums"
                    >
                      {PROFILE.whatsappNumber} ↗
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7E7C76] font-semibold mb-4">
                  {lang === 'ar' ? 'التخصصات' : 'Capabilities'}
                </h3>
                <ul className="space-y-2.5 text-[12.5px] text-[#9E9C96]">
                  <li>{lang === 'ar' ? 'منصات SaaS متعددة المستأجرين' : 'Multi-Tenant SaaS'}</li>
                  <li>{lang === 'ar' ? 'أنظمة Laravel و Go' : 'Laravel & Go Backends'}</li>
                  <li>{lang === 'ar' ? 'الفوترة الإلكترونية ZATCA' : 'ZATCA Phase 2 APIs'}</li>
                  <li>{lang === 'ar' ? 'تطبيقات React و TypeScript' : 'React & TypeScript UIs'}</li>
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7E7C76] font-semibold mb-4">
                  {lang === 'ar' ? 'استكشف' : 'Explore'}
                </h3>
                <ul className="space-y-2.5 text-[13px]">
                  <li>
                    <button
                      type="button"
                      onClick={onOpenCv}
                      className="text-[#F7F5F0] hover:text-[#D63A2E] transition-colors cursor-pointer"
                    >
                      {lang === 'ar' ? 'السيرة الذاتية / PDF' : 'Printable CV / PDF'}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenArchive}
                      className="text-[#F7F5F0] hover:text-[#D63A2E] transition-colors cursor-pointer"
                    >
                      {lang === 'ar' ? 'الأرشيف الكامل (+70 موقع)' : 'Full Archive (70+ Sites)'}
                    </button>
                  </li>
                  <li>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#F7F5F0] hover:text-[#D63A2E] transition-colors"
                    >
                      GitHub ↗
                    </a>
                  </li>
                  <li>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#F7F5F0] hover:text-[#D63A2E] transition-colors"
                    >
                      LinkedIn ↗
                    </a>
                  </li>
                  <li>
                    <a
                      href={PROFILE.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#F7F5F0] hover:text-[#D63A2E] transition-colors"
                    >
                      YouTube ↗
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Bar: Copyright + Live Cairo Clock + Back to Top */}
          <div className="pt-6 border-t border-[#F7F5F0]/10 flex flex-wrap items-center justify-between gap-4 text-[12px] text-[#7E7C76]">
            <p>
              © {new Date().getFullYear()} {lang === 'ar' ? PROFILE.nameAr : PROFILE.name}
              <span aria-hidden="true"> · </span>
              <span>{lang === 'ar' ? 'جميع الحقوق محفوظة' : 'All rights reserved'}</span>
            </p>

            <div className="flex items-center gap-4">
              {cairoTime && (
                <span className="font-mono text-[11.5px] px-2.5 py-1 rounded-md bg-[#F7F5F0]/[0.04] border border-[#F7F5F0]/10 text-[#D1D0C9] tabular-nums">
                  {lang === 'ar' ? 'الإسماعيلية' : 'ISM'} {cairoTime}
                </span>
              )}

              <button
                type="button"
                onClick={onBackToTop}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#F7F5F0]/16 bg-[#141416] hover:border-[#D63A2E] hover:text-[#D63A2E] text-[#F7F5F0] transition-colors cursor-pointer"
              >
                <span aria-hidden="true">↑</span>
                <span>{lang === 'ar' ? 'الأعلى' : 'Top'}</span>
              </button>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}
