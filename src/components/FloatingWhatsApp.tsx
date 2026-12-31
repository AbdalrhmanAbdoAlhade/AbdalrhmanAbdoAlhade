import React from 'react';
import { useReducedMotion } from 'motion/react';
import * as m from 'motion/react-m';
import { SocialIcon } from './TechBrandIcons';
import { Language, PROFILE } from '../data/portfolioData';
import { SPRING_PLAYFUL } from '../lib/springs';

interface FloatingWhatsAppProps {
  lang: Language;
  isLightTheme: boolean;
  hidden?: boolean;
}

export function FloatingWhatsApp({
  lang,
  isLightTheme,
  hidden = false,
}: FloatingWhatsAppProps) {
  const shouldReduce = useReducedMotion();
  if (hidden) return null;

  const greeting =
    lang === 'ar'
      ? 'مرحباً عبدالرحمن، أرغب في مناقشة مشروع جديد.'
      : "Hi Abdalrhman, I'd like to discuss a new project.";
  const href = `${PROFILE.whatsapp}?text=${encodeURIComponent(greeting)}`;
  const label = lang === 'ar' ? 'تواصل عبر واتساب' : 'Chat on WhatsApp';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="group fixed safe-fixed-bottom-end z-40 inline-flex items-center gap-0 hover:gap-2.5 focus-visible:outline-2 focus-visible:outline-[#25D366] focus-visible:outline-offset-4 transition-all duration-300"
    >
      {/* Expandable Editorial Label on Hover (Desktop) */}
      <span
        className={`hidden sm:inline-flex items-center px-3.5 py-2 rounded-full text-[12px] font-medium tracking-[0.02em] whitespace-nowrap opacity-0 translate-x-2 rtl:-translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 shadow-[0_12px_28px_rgba(0,0,0,0.28)] border ${
          isLightTheme
            ? 'bg-[#141416] text-[#FAF7F2] border-[#141416]/15'
            : 'bg-[#141416]/95 text-[#F7F5F0] border-[#F7F5F0]/14 backdrop-blur-md'
        }`}
      >
        {label}
      </span>

      {/* Distinctive Rotating-Beam WhatsApp Medallion */}
      <span className="relative inline-flex items-center justify-center w-[54px] h-[54px] sm:w-[58px] sm:h-[58px] shrink-0">
        {/* Soft ambient pulse halo */}
        <span
          aria-hidden="true"
          className="wa-halo-ring pointer-events-none absolute inset-0 rounded-full border border-[#25D366]/55"
        />

        {/* Rotating luminous rim */}
        <m.span
          whileHover={shouldReduce ? undefined : { scale: 1.07 }}
          whileTap={shouldReduce ? undefined : { scale: 0.91 }}
          transition={SPRING_PLAYFUL}
          className="relative inline-flex items-center justify-center w-full h-full p-[2px] rounded-full overflow-hidden shadow-[0_14px_34px_rgba(0,0,0,0.45),0_0_24px_rgba(37,211,102,0.22)]"
        >
          <span aria-hidden="true" className="wa-beam-track" />

          {/* Dark sculpted interior matching the portfolio's editorial finish */}
          <span className="relative z-10 inline-flex items-center justify-center w-full h-full rounded-full bg-gradient-to-br from-[#13251B] via-[#0E1813] to-[#0A0A0B] text-[#25D366] group-hover:bg-gradient-to-br group-hover:from-[#25D366] group-hover:to-[#1CA952] group-hover:text-[#07140C] transition-colors duration-300">
            <SocialIcon name="whatsapp" className="w-[24px] h-[24px] sm:w-[26px] sm:h-[26px]" />
          </span>
        </m.span>
      </span>
    </a>
  );
}
