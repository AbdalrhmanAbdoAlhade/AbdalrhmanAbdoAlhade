import React, { useState } from 'react';
import {
  API_SHOWCASE_TABS,
  Language,
  PRODUCTION_INTEGRATIONS,
} from '../data/portfolioData';
import { INFRA_TOOLS, TECH_MATRIX_CARDS } from '../data/extraSectionsData';

interface CraftSlideProps {
  lang: Language;
  onOpenArchive: () => void;
  onPrevChapter?: () => void;
  onNextChapter?: () => void;
}

type RoleId = 'backend' | 'fullstack' | 'api' | 'devops';

export function CraftSlide({
  lang,
  onOpenArchive,
  onPrevChapter,
  onNextChapter,
}: CraftSlideProps) {
  const [activeRole, setActiveRole] = useState<RoleId>('backend');
  const [codeTabIndex, setCodeTabIndex] = useState(0);

  const roles: Array<{
    id: RoleId;
    num: string;
    title: string;
    desc: string;
  }> =
    lang === 'ar'
      ? [
          {
            id: 'backend',
            num: '00',
            title: 'هندسة الخوادم والـ SaaS',
            desc: 'تصميم أنظمة خلفية قابلة للتوسع متعددة المستأجرين (Multi-Tenant) باستخدام Laravel و Go مع عزل كامل للبيانات وصلاحيات RBAC دقيقة.',
          },
          {
            id: 'fullstack',
            num: '01',
            title: 'تطبيقات ويب متكاملة',
            desc: 'ربط واجهات React و TypeScript سريعة الاستجابة بمحركات خلفية موثوقة تخدم لوحات التحكم والمنصات التجارية.',
          },
          {
            id: 'api',
            num: '02',
            title: 'واجهات البرمجة والتكاملات',
            desc: 'واجهات REST API موثقة مع بوابات الدفع EdfaPay، الفوترة الإلكترونية ZATCA المرحلة الثانية، وشركات الشحن والإشعارات اللحظية.',
          },
          {
            id: 'devops',
            num: '03',
            title: 'الحاويات والاستقرار الإنتاجي',
            desc: 'إعداد بيئات Docker و PostgreSQL و Redis مع خطوط نشر CI/CD لضمان سرعة الاستجابة واستمرارية الخدمة دون انقطاع.',
          },
        ]
      : [
          {
            id: 'backend',
            num: '00',
            title: 'Backend Systems & SaaS',
            desc: 'Architecting scalable multi-tenant platforms in Laravel and Go with strict tenant isolation, RBAC policy gates, and ACID double-entry ledgers.',
          },
          {
            id: 'fullstack',
            num: '01',
            title: 'Full-Stack Applications',
            desc: 'Pairing responsive React and TypeScript interfaces with resilient backend services across e-commerce, legal ERP, and booking platforms.',
          },
          {
            id: 'api',
            num: '02',
            title: 'API Architecture & ZATCA',
            desc: 'Idempotent REST APIs integrated with EdfaPay & Mada checkout, ZATCA Phase 2 e-invoicing, courier webhooks, and Firebase FCM.',
          },
          {
            id: 'devops',
            num: '03',
            title: 'Containers & Reliability',
            desc: 'Dockerized stacks backed by PostgreSQL, MySQL, and Redis queues, shipped through automated CI/CD pipelines for zero-downtime releases.',
          },
        ];

  const primaryRole = roles[0];
  const supportingRoles = roles.slice(1);
  const currentCodeTab = API_SHOWCASE_TABS[codeTabIndex];

  return (
    <section
      aria-label={lang === 'ar' ? 'الخبرات والتقنيات' : 'Roles and craft'}
      className="w-full min-h-[100svh] bg-[#0A0A0B] text-[#F7F5F0] flex items-center safe-top-roomy safe-bottom-bar-offset safe-inline lg:py-28"
    >
      <div className="w-full max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] gap-12 lg:gap-20 items-center editorial-reveal">
        {/* Left Editorial Typography & Hairline Accordion */}
        <div className="flex flex-col items-start min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9E9C96] mb-5">
            <span className="text-[#D63A2E]">02</span> — {lang === 'ar' ? 'الخبرات والممارسة' : 'Roles & Craft'}
          </p>

          {/* Primary Role */}
          <button
            type="button"
            onClick={() => setActiveRole('backend')}
            className={`w-full max-w-[560px] text-start cursor-pointer transition-opacity duration-300 ${
              activeRole === 'backend' ? 'opacity-100' : 'opacity-50 hover:opacity-85'
            }`}
          >
            <h2 className="font-display font-normal text-[clamp(2.2rem,4.3vw,3.9rem)] leading-[1.06] tracking-[-0.03em] text-[#F7F5F0] text-balance">
              {primaryRole.title}
            </h2>
            <div className="roles-reveal" data-open={activeRole === 'backend'}>
              <div>
                <p className="pt-4 text-[15px] sm:text-[16.5px] font-light leading-[1.65] text-[#C7C5BF] max-w-[500px]">
                  {primaryRole.desc}
                </p>
              </div>
            </div>
          </button>

          {/* Supporting Hairline Editorial Rows */}
          <div className="w-full max-w-[540px] mt-8 border-t border-[#F7F5F0]/10 flex flex-col">
            {supportingRoles.map((role) => {
              const isActive = activeRole === role.id;
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setActiveRole(role.id)}
                  className={`w-full text-start py-4 border-b border-[#F7F5F0]/10 cursor-pointer transition-opacity duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-50 hover:opacity-85'
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-mono text-[11px] tracking-[0.12em] tabular-nums shrink-0 transition-colors ${
                        isActive ? 'text-[#D63A2E]' : 'text-[#9E9C96]'
                      }`}
                    >
                      {role.num}
                    </span>
                    <span className="font-display text-[19px] sm:text-[22px] font-normal leading-snug text-[#F7F5F0]">
                      {role.title}
                    </span>
                  </div>
                  <div className="roles-reveal" data-open={isActive}>
                    <div>
                      <p className="pt-2.5 ps-8 text-[14px] font-light leading-[1.6] text-[#B8B5AE]">
                        {role.desc}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenArchive}
            className="mt-7 inline-flex items-center gap-2 text-[13px] text-[#9E9C96] hover:text-[#F7F5F0] border-b border-[#F7F5F0]/15 hover:border-[#D63A2E] pb-1 transition-colors cursor-pointer"
          >
            <span>
              {lang === 'ar' ? 'تصفح المستودعات مفتوحة المصدر والأرشيف' : 'View open source repos & live API archive'}
            </span>
            <span className="text-[#D63A2E]" aria-hidden="true">
              {lang === 'ar' ? '←' : '→'}
            </span>
          </button>
        </div>

        {/* Right Column: Clean 4:3 Editorial Technical Showcase */}
        <div className="w-full">
          <div className="w-full aspect-[4/3] min-h-[340px] rounded-[10px] bg-[#121214] border border-[#F7F5F0]/10 p-5 sm:p-7 flex flex-col justify-between shadow-[0_26px_64px_rgba(0,0,0,0.55)] overflow-hidden">
            {(activeRole === 'backend' || activeRole === 'api') && (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#F7F5F0]/10">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {API_SHOWCASE_TABS.map((tab, idx) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setCodeTabIndex(idx)}
                        className={`px-2.5 py-1 text-[11px] font-mono rounded-md cursor-pointer transition-colors whitespace-nowrap ${
                          codeTabIndex === idx
                            ? 'bg-[#D63A2E] text-[#F7F5F0]'
                            : 'text-[#9E9C96] hover:text-[#F7F5F0] hover:bg-[#F7F5F0]/5'
                        }`}
                      >
                        {tab.language.toUpperCase()}
                      </button>
                    ))}
                  </div>
                  <span className="text-[11px] font-mono text-[#9E9C96] truncate">
                    {currentCodeTab.tag}
                  </span>
                </div>

                <div
                  data-scroll-container="true"
                  className="my-3 flex-1 min-h-0 overflow-auto editorial-scroll"
                  dir="ltr"
                >
                  <pre className="text-[11.5px] sm:text-[12.5px] leading-[1.6] font-mono text-[#E7E5DE] whitespace-pre">
                    <code>{currentCodeTab.code}</code>
                  </pre>
                </div>

                <div className="pt-3 border-t border-[#F7F5F0]/10 flex items-center justify-between gap-3">
                  <p className="text-[12px] text-[#9E9C96] line-clamp-1">
                    {lang === 'ar' ? currentCodeTab.descAr : currentCodeTab.descEn}
                  </p>
                </div>
              </>
            )}

            {activeRole === 'fullstack' && (
              <div className="flex flex-col h-full justify-between gap-4">
                <div className="pb-3 border-b border-[#F7F5F0]/10 flex items-center justify-between">
                  <h3 className="font-display text-lg text-[#F7F5F0]">
                    {lang === 'ar' ? 'منظومة اللغات والأطر' : 'Core Languages & Frameworks'}
                  </h3>
                  <span className="font-mono text-[11px] text-[#D63A2E] tabular-nums">04</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 flex-1 content-center">
                  {TECH_MATRIX_CARDS.map((item) => (
                    <div key={item.id} className="border-t border-[#F7F5F0]/10 pt-3">
                      <div className="flex items-baseline justify-between gap-2 mb-1">
                        <span className="font-display text-base text-[#F7F5F0]">{item.name}</span>
                        <span className="font-mono text-[10px] text-[#D63A2E] uppercase tracking-wider">
                          {item.code}
                        </span>
                      </div>
                      <p className="text-[12px] text-[#9E9C96] leading-relaxed mb-2">
                        {item.frameworks.map((f) => f.name).join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeRole === 'devops' && (
              <div className="flex flex-col h-full justify-between gap-4">
                <div className="pb-3 border-b border-[#F7F5F0]/10 flex items-center justify-between">
                  <h3 className="font-display text-lg text-[#F7F5F0]">
                    {lang === 'ar' ? 'البنية التحتية والتكاملات' : 'Infrastructure & Integrations'}
                  </h3>
                  <span className="font-mono text-[11px] text-[#D63A2E] tabular-nums">
                    {INFRA_TOOLS.length + PRODUCTION_INTEGRATIONS.length}
                  </span>
                </div>
                <div
                  data-scroll-container="true"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 flex-1 overflow-auto editorial-scroll pr-1"
                >
                  {INFRA_TOOLS.map((tool) => (
                    <div
                      key={tool.name}
                      className="flex items-center justify-between gap-2 py-2 border-b border-[#F7F5F0]/[0.07]"
                    >
                      <span className="text-[13px] text-[#F7F5F0]">{tool.name}</span>
                      <span className="text-[10.5px] font-mono text-[#9E9C96] shrink-0">
                        {lang === 'ar' ? tool.categoryAr : tool.categoryEn}
                      </span>
                    </div>
                  ))}
                  {PRODUCTION_INTEGRATIONS.slice(0, 4).map((intg) => (
                    <div
                      key={intg.nameEn}
                      className="flex items-center justify-between gap-2 py-2 border-b border-[#F7F5F0]/[0.07]"
                    >
                      <span className="text-[12.5px] text-[#D4D1C8] truncate">
                        {lang === 'ar' ? intg.nameAr : intg.nameEn}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {(onPrevChapter || onNextChapter) && (
          <div className="lg:col-span-2 pt-6 border-t border-[#F7F5F0]/10 flex items-center justify-between gap-4">
            {onPrevChapter ? (
              <button
                type="button"
                onClick={onPrevChapter}
                className="text-[12px] font-mono uppercase tracking-[0.12em] text-[#9E9C96] hover:text-[#F7F5F0] py-2 transition-colors cursor-pointer"
              >
                {lang === 'ar' ? '↑ السابق: الأعمال' : '↑ Prev: Work'}
              </button>
            ) : (
              <span />
            )}
            {onNextChapter && (
              <button
                type="button"
                onClick={onNextChapter}
                className="text-[12px] font-mono uppercase tracking-[0.12em] text-[#D63A2E] hover:text-[#F7F5F0] py-2 transition-colors cursor-pointer"
              >
                {lang === 'ar' ? 'التالي: عني ↓' : 'Next: About ↓'}
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
