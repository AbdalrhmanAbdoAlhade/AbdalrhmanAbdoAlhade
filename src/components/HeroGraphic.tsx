import React, { useEffect, useMemo, useState } from 'react';
import { Language, ProjectItem } from '../data/portfolioData';

interface HeroGraphicProps {
  projects: ProjectItem[];
  lang: Language;
  onSelectProject?: (project: ProjectItem) => void;
}

interface CodeSnippet {
  filename: string;
  lines: string[];
}

const CODE_SNIPPETS: CodeSnippet[] = [
  {
    filename: 'TenantMiddleware.php',
    lines: [
      'public function handle(Request $req)',
      '{',
      '  $host = $req->getHost();',
      '  $tenant = Tenant::resolve($host);',
      "  DB::purge('tenant');",
      "  config(['db.tenant' => $tenant->db]);",
      '  return $next($req);',
      '}',
    ],
  },
  {
    filename: 'ledger_payout.go',
    lines: [
      'func ProcessPayout(id string, amt int64) {',
      '  fee := amt * 5 / 100',
      '  net := amt - fee',
      '  tx := ledger.NewTx()',
      '  tx.Debit("Wallet:"+id, amt)',
      '  tx.Credit("Commission", fee)',
      '  tx.Credit("Payable", net)',
      '  return tx.CommitIfBalanced()',
      '}',
    ],
  },
  {
    filename: 'checkout.http',
    lines: [
      'POST /api/v1/orders/checkout',
      'Host: api.zh-innovation.tech',
      'X-Idempotency-Key: idem_948f2c',
      '{',
      '  "payment": "edfapay",',
      '  "zatca": "phase_2_reported",',
      '  "fcm_dispatched": true',
      '}',
    ],
  },
];

function colorizeLine(line: string): React.ReactNode {
  const trimmed = line.trim();
  if (trimmed.startsWith('//')) {
    return <span className="text-[#6B7280]">{line}</span>;
  }

  const tokens = line.split(/(\s+|"[^"]*"|'[^']*'|[:{}(),;]+)/g);
  return tokens.map((tok, i) => {
    if (!tok) return null;
    if (/^(".*"|'.*')$/.test(tok)) {
      return (
        <span key={i} className="text-[#B8F122]">
          {tok}
        </span>
      );
    }
    if (
      /^(public|function|return|func|POST|Host:|X-Idempotency-Key:|config|DB::purge|Tenant::resolve|ledger\.NewTx)$/.test(
        tok
      )
    ) {
      return (
        <span key={i} className="text-[#60A5FA]">
          {tok}
        </span>
      );
    }
    if (/^\$/.test(tok) || /^(tx|fee|net|amt|id)$/.test(tok)) {
      return (
        <span key={i} className="text-[#E2E8F0]">
          {tok}
        </span>
      );
    }
    if (/^(Debit|Credit|CommitIfBalanced|handle|ProcessPayout)$/.test(tok)) {
      return (
        <span key={i} className="text-[#A3E635]">
          {tok}
        </span>
      );
    }
    if (/^[0-9]+$/.test(tok)) {
      return (
        <span key={i} className="text-[#38BDF8]">
          {tok}
        </span>
      );
    }
    return (
      <span key={i} className="text-[#CBD5E1]">
        {tok}
      </span>
    );
  });
}

export function HeroGraphic({ projects, lang, onSelectProject }: HeroGraphicProps) {
  const [snippetIndex, setSnippetIndex] = useState(0);
  const [typedChars, setTypedChars] = useState(0);
  const [phase, setPhase] = useState<'typing' | 'reveal' | 'emblem'>('typing');
  const [projectIndex, setProjectIndex] = useState(0);
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});
  const [reducedMotion, setReducedMotion] = useState(false);

  const cycleProjects = useMemo(() => {
    const withImages = projects.filter((p) => Boolean(p.imageUrl || p.mockupUrl));
    return withImages.length > 0 ? withImages : projects;
  }, [projects]);

  const activeSnippet = CODE_SNIPPETS[snippetIndex % CODE_SNIPPETS.length];
  const fullCodeText = activeSnippet.lines.join('\n');
  const activeProject =
    cycleProjects.length > 0 ? cycleProjects[projectIndex % cycleProjects.length] : null;
  const activeImageUrl = activeProject
    ? !imgFailed[activeProject.id]
      ? activeProject.imageUrl || activeProject.mockupUrl
      : activeProject.mockupUrl
    : null;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setTypedChars(fullCodeText.length);
      setPhase('reveal');
      return;
    }

    if (phase === 'typing') {
      if (typedChars < fullCodeText.length) {
        const timer = window.setTimeout(() => {
          setTypedChars((prev) => Math.min(prev + 3, fullCodeText.length));
        }, 28);
        return () => window.clearTimeout(timer);
      }
      const timer = window.setTimeout(() => {
        setPhase('reveal');
      }, 450);
      return () => window.clearTimeout(timer);
    }

    if (phase === 'reveal') {
      const timer = window.setTimeout(() => {
        setPhase('emblem');
      }, 3400);
      return () => window.clearTimeout(timer);
    }

    const timer = window.setTimeout(() => {
      setSnippetIndex((prev) => (prev + 1) % CODE_SNIPPETS.length);
      setProjectIndex((prev) => (prev + 1) % Math.max(1, cycleProjects.length));
      setTypedChars(0);
      setPhase('typing');
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [phase, typedChars, fullCodeText.length, cycleProjects.length, reducedMotion]);

  const visibleCode = fullCodeText.slice(0, typedChars);
  const visibleLines = visibleCode.split('\n');
  const showProjectOnFront = phase === 'reveal' && Boolean(activeProject);

  return (
    <div
      dir="ltr"
      className="relative w-full h-full min-h-[340px] sm:min-h-[390px] lg:min-h-[450px] flex items-center justify-center select-none"
    >
      {/* Ambient Depth Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle at 58% 42%, rgba(184, 241, 34, 0.16) 0%, rgba(56, 189, 248, 0.11) 36%, transparent 72%)',
        }}
      />

      {/* True CSS 3D Perspective Stage */}
      <div
        className="relative w-full max-w-[610px] aspect-[16/11] flex items-center justify-center"
        style={{ perspective: '1050px', transformStyle: 'preserve-3d' }}
      >
        {/* Interactive 3D Scene Group driven by spring-damped CSS vars */}
        <div className="hero-3d-scene relative w-full h-full">
          {/* Depth Plane -115px: Isometric Floor Grid, Wireframe Globe & Back Orbital Arc */}
          <svg
            viewBox="0 0 640 440"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
            style={{ transform: 'translateZ(-115px)' }}
          >
            <defs>
              <linearGradient
                id="limeOrbitBack"
                x1="120"
                y1="240"
                x2="620"
                y2="55"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#B8F122" stopOpacity="0.12" />
                <stop offset="65%" stopColor="#B8F122" stopOpacity="0.52" />
                <stop offset="100%" stopColor="#B8F122" stopOpacity="0.95" />
              </linearGradient>
            </defs>

            <g opacity="0.2" stroke="#94A3B8" strokeWidth="0.75">
              <path d="M20 295 L315 125 L620 295" />
              <path d="M75 330 L360 165 L625 315" />
              <path d="M135 365 L405 205 L630 335" />
              <path d="M170 115 L495 305" />
              <path d="M90 175 L435 375" />
            </g>

            {/* Wireframe Globe */}
            <g transform="translate(528, 126)" opacity="0.65">
              <circle
                cx="0"
                cy="0"
                r="58"
                stroke="#B8F122"
                strokeOpacity="0.45"
                strokeWidth="1"
                fill="#07090B"
                fillOpacity="0.52"
              />
              <ellipse
                cx="0"
                cy="0"
                rx="25"
                ry="58"
                stroke="#B8F122"
                strokeOpacity="0.32"
                strokeWidth="0.9"
              />
              <ellipse
                cx="0"
                cy="0"
                rx="44"
                ry="58"
                stroke="#B8F122"
                strokeOpacity="0.22"
                strokeWidth="0.9"
              />
              <ellipse
                cx="0"
                cy="0"
                rx="58"
                ry="18"
                stroke="#B8F122"
                strokeOpacity="0.34"
                strokeWidth="0.9"
              />
              <ellipse
                cx="0"
                cy="-27"
                rx="48"
                ry="11"
                stroke="#B8F122"
                strokeOpacity="0.22"
                strokeWidth="0.8"
              />
              <ellipse
                cx="0"
                cy="27"
                rx="48"
                ry="11"
                stroke="#B8F122"
                strokeOpacity="0.22"
                strokeWidth="0.8"
              />
            </g>

            <path
              d="M148 252 C 122 175, 310 88, 634 44"
              stroke="url(#limeOrbitBack)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>

          {/* Depth Plane -68px & -32px: Isometric Glass Hardware Base Slabs */}
          <div
            className="absolute left-[22%] bottom-[8%] w-[58%] h-[34%] rounded-2xl pointer-events-none"
            aria-hidden="true"
            style={{
              transform: 'rotateX(68deg) rotateZ(-22deg) translateZ(-68px)',
              background:
                'linear-gradient(135deg, rgba(30, 41, 59, 0.84) 0%, rgba(15, 23, 42, 0.96) 60%, rgba(7, 9, 11, 0.98) 100%)',
              border: '1px solid rgba(56, 189, 248, 0.42)',
              boxShadow:
                '0 32px 72px rgba(0, 0, 0, 0.9), inset 0 0 30px rgba(56, 189, 248, 0.18), 0 0 42px rgba(184, 241, 34, 0.12)',
            }}
          >
            <div
              className="absolute inset-x-[20%] bottom-[26%] h-[16%] rounded-full"
              style={{
                background: 'linear-gradient(90deg, transparent, #B8F122, #A3E635, transparent)',
                boxShadow: '0 0 28px rgba(184, 241, 34, 0.85)',
                opacity: 0.92,
              }}
            />
          </div>

          <div
            className="absolute left-[26%] bottom-[13%] w-[52%] h-[30%] rounded-2xl pointer-events-none"
            aria-hidden="true"
            style={{
              transform: 'rotateX(68deg) rotateZ(-22deg) translateZ(-32px)',
              background:
                'linear-gradient(135deg, rgba(51, 65, 85, 0.48) 0%, rgba(15, 23, 42, 0.72) 100%)',
              border: '1px solid rgba(147, 197, 253, 0.45)',
              boxShadow: '0 22px 48px rgba(0, 0, 0, 0.68)',
            }}
          />

          {/* Depth Plane +18px: Back 3D Code Editor Window with live typing effect */}
          <div
            className="absolute right-[10%] top-[6%] w-[50%] sm:w-[46%] rounded-xl overflow-hidden border border-[#60A5FA]/45 backdrop-blur-md shadow-[0_30px_68px_rgba(0,0,0,0.82)]"
            style={{
              transform: 'translateZ(18px) rotateY(-8deg) rotateX(4deg)',
              background:
                'linear-gradient(160deg, rgba(17, 24, 39, 0.92) 0%, rgba(9, 13, 22, 0.94) 100%)',
            }}
          >
            <div className="flex items-center justify-between px-3 py-2 border-b border-white/[0.08] bg-black/35">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#EF4444]/85" />
                <span className="w-2 h-2 rounded-full bg-[#F59E0B]/85" />
                <span className="w-2 h-2 rounded-full bg-[#B8F122]" />
              </div>
              <span className="font-mono text-[10px] sm:text-[11px] text-[#94A3B8] truncate">
                {activeSnippet.filename}
              </span>
            </div>

            <div className="relative p-3 sm:p-3.5 min-h-[168px] sm:min-h-[192px] font-mono text-[10px] sm:text-[11px] leading-[1.6] overflow-hidden">
              {visibleLines.map((line, idx) => (
                <div key={idx} className="flex gap-2.5 whitespace-pre">
                  <span className="text-[#475569] select-none w-3.5 text-right shrink-0 tabular-nums">
                    {idx + 1}
                  </span>
                  <span className="min-w-0 truncate">
                    {colorizeLine(line)}
                    {idx === visibleLines.length - 1 && (
                      <span
                        className="inline-block w-[6px] h-[12px] ms-0.5 bg-[#B8F122] align-middle animate-pulse"
                        aria-hidden="true"
                      />
                    )}
                  </span>
                </div>
              ))}
              {/* Pointer-reactive sheen */}
              <div
                className="hero-3d-back-glare absolute inset-0 pointer-events-none"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Depth Plane +72px: Front 3D Frosted Glass Pane (</> emblem & cycling API project preview) */}
          <div
            role={showProjectOnFront && activeProject && onSelectProject ? 'button' : undefined}
            tabIndex={showProjectOnFront && activeProject && onSelectProject ? 0 : undefined}
            onClick={() => {
              if (showProjectOnFront && activeProject && onSelectProject) {
                onSelectProject(activeProject);
              }
            }}
            onKeyDown={(e) => {
              if (
                showProjectOnFront &&
                activeProject &&
                onSelectProject &&
                (e.key === 'Enter' || e.key === ' ')
              ) {
                e.preventDefault();
                onSelectProject(activeProject);
              }
            }}
            aria-label={
              showProjectOnFront && activeProject
                ? `${activeProject.title} — ${lang === 'ar' ? 'فتح تفاصيل المشروع' : 'Inspect project'}`
                : undefined
            }
            className={`absolute left-[11%] top-[23%] w-[53%] sm:w-[49%] aspect-[16/11] rounded-2xl overflow-hidden border backdrop-blur-md transition-[border-color,box-shadow] duration-500 animate-float-slow ${
              showProjectOnFront
                ? 'border-[#B8F122]/70 cursor-pointer shadow-[0_32px_72px_rgba(0,0,0,0.85),0_0_32px_rgba(184,241,34,0.22)]'
                : 'border-[#93C5FD]/60 shadow-[0_32px_72px_rgba(0,0,0,0.78),inset_0_1px_0_rgba(255,255,255,0.25)]'
            }`}
            style={{
              transform: 'translateZ(96px) rotateY(9deg) rotateX(2deg)',
              background:
                'linear-gradient(145deg, rgba(148, 163, 184, 0.24) 0%, rgba(15, 23, 42, 0.56) 55%, rgba(56, 189, 248, 0.2) 100%)',
            }}
          >
            {/* Glowing </> Emblem */}
            <div
              className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-500 ${
                showProjectOnFront
                  ? 'opacity-0 scale-95 pointer-events-none'
                  : 'opacity-100 scale-100'
              }`}
            >
              <svg
                viewBox="0 0 120 72"
                fill="none"
                className="w-24 sm:w-28 h-auto drop-shadow-[0_0_18px_rgba(184,241,34,0.82)]"
                aria-hidden="true"
              >
                <path
                  d="M36 16 L12 36 L36 56"
                  stroke="#B8F122"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M84 16 L108 36 L84 56"
                  stroke="#B8F122"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M68 10 L52 62"
                  stroke="#B8F122"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
              </svg>
              <span className="mt-2 font-mono text-[10px] text-[#CBD5E1]/85 tracking-wide">
                {phase === 'typing'
                  ? lang === 'ar'
                    ? 'جارٍ بناء الواجهة...'
                    : 'compiling preview...'
                  : 'api.zh-innovation.tech'}
              </span>
            </div>

            {/* Live API Project Preview */}
            {activeProject && (
              <div
                className={`absolute inset-0 transition-all duration-500 ${
                  showProjectOnFront
                    ? 'opacity-100 scale-100'
                    : 'opacity-0 scale-105 pointer-events-none'
                }`}
              >
                {activeImageUrl ? (
                  <img
                    src={activeImageUrl}
                    alt={activeProject.title}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setImgFailed((prev) => ({ ...prev, [activeProject.id]: true }))
                    }
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#131922] via-[#0B0F17] to-[#07090B] flex items-center justify-center p-4">
                    <span className="font-mono text-xs text-[#B8F122] text-center">
                      {activeProject.title}
                    </span>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-[#07090B]/95 via-[#07090B]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3 sm:p-3.5 flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono text-[#B8F122] truncate">
                      {lang === 'ar' ? activeProject.categoryAr : activeProject.category} ·{' '}
                      {activeProject.year}
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-white truncate">
                      {activeProject.title}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    {cycleProjects.slice(0, 5).map((p, idx) => (
                      <span
                        key={p.id}
                        className={`h-1 rounded-full transition-all ${
                          idx === projectIndex % Math.min(5, cycleProjects.length)
                            ? 'w-3.5 bg-[#B8F122]'
                            : 'w-1 bg-white/35'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Dynamic Mouse-Tracking Specular Glass Glare */}
            <div
              className="hero-3d-glare absolute inset-0 pointer-events-none"
              aria-hidden="true"
            />
          </div>

          {/* Depth Plane +116px: Foreground Electric Lime Orbit Ribbon orbiting in true 3D */}
          <svg
            viewBox="0 0 640 440"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
            style={{ transform: 'translateZ(116px)' }}
          >
            <defs>
              <linearGradient
                id="limeOrbitFront"
                x1="110"
                y1="275"
                x2="625"
                y2="52"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#B8F122" stopOpacity="0.92" />
                <stop offset="50%" stopColor="#C9F74D" stopOpacity="1" />
                <stop offset="100%" stopColor="#B8F122" stopOpacity="0.14" />
              </linearGradient>
              <filter id="ribbonGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path
              d="M112 248 C 120 330, 345 292, 578 108 C 602 88, 622 70, 636 52"
              stroke="url(#limeOrbitFront)"
              strokeWidth="5"
              strokeLinecap="round"
              filter="url(#ribbonGlow)"
            />
          </svg>

          {/* Depth Plane +138px & +74px: Floating Glass Micro-Cubes with gentle Z-depth drift */}
          <div
            aria-hidden="true"
            className="absolute left-[4%] top-[46%] w-7 h-7 rounded-md border border-[#B8F122]/65 bg-[#B8F122]/18 backdrop-blur-sm shadow-[0_0_26px_rgba(184,241,34,0.38)]"
            style={{ animation: 'cubeDriftA 7s ease-in-out infinite' }}
          />
          <div
            aria-hidden="true"
            className="absolute right-[4%] bottom-[26%] w-8 h-8 rounded-md border border-[#93C5FD]/60 bg-[#1E293B]/70 backdrop-blur-sm shadow-[0_16px_36px_rgba(0,0,0,0.72)]"
            style={{ animation: 'cubeDriftB 8s ease-in-out infinite' }}
          />
          <div
            aria-hidden="true"
            className="hidden sm:flex absolute right-[18%] top-[1%] px-2 py-1 rounded-md border border-[#B8F122]/45 bg-[#0B0F14]/88 font-mono text-[10px] text-[#B8F122] backdrop-blur-sm shadow-[0_16px_32px_rgba(0,0,0,0.65)]"
            style={{ transform: 'translateZ(112px) rotateY(-10deg)' }}
          >
            {activeSnippet.filename}
          </div>
        </div>
      </div>
    </div>
  );
}
