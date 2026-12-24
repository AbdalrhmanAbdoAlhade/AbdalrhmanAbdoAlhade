import React, { useState } from 'react';
import { ArrowUp, Check, Mail } from 'lucide-react';
import { SocialIcon } from './TechBrandIcons';
import { Language, PROFILE, UI_COPY } from '../data/portfolioData';

interface FooterCtaProps {
  lang: Language;
  onOpenContact: () => void;
}

export function FooterCta({ lang, onOpenContact }: FooterCtaProps) {
  const [copied, setCopied] = useState(false);
  const copy = UI_COPY[lang];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      onOpenContact();
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="pt-4 pb-8 scroll-mt-20">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-surface border border-white/[0.08] rounded-2xl px-5 sm:px-7 py-4 flex flex-col lg:flex-row items-center justify-between gap-4">
          {/* Left CTA Headline */}
          <button
            type="button"
            onClick={onOpenContact}
            className="flex items-center gap-3 text-start group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime rounded-lg"
          >
            <span
              className="w-1.5 h-7 rounded-full bg-lime rotate-[18deg] shrink-0"
              aria-hidden="true"
            />
            <span className="text-lg sm:text-xl font-extrabold tracking-tight text-white">
              {copy.footer.ctaPrefix}{' '}
              <span className="text-lime group-hover:underline">
                {copy.footer.ctaAccent}
              </span>
            </span>
          </button>

          {/* Center Email Copy */}
          <div className="flex items-center justify-center lg:border-x lg:border-white/[0.08] lg:px-8">
            <button
              type="button"
              onClick={handleCopyEmail}
              title={copy.footer.copyHint}
              className="inline-flex items-center gap-2 text-xs sm:text-sm text-ink-secondary hover:text-lime transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime rounded px-2 py-1"
            >
              {copied ? (
                <Check className="w-4 h-4 text-lime" />
              ) : (
                <Mail className="w-4 h-4 text-ink-muted" />
              )}
              <span>{copied ? copy.footer.copied : PROFILE.email}</span>
            </button>
          </div>

          {/* Right Socials & Scroll to Top */}
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-3.5">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-ink-secondary hover:text-lime transition-colors p-1.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
              >
                <SocialIcon name="github" className="w-5 h-5" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-ink-secondary hover:text-lime transition-colors p-1.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
              >
                <SocialIcon name="linkedin" className="w-5 h-5" />
              </a>
              <a
                href={PROFILE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={copy.footer.whatsappLabel}
                className="text-ink-secondary hover:text-lime transition-colors p-1.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
              >
                <SocialIcon name="whatsapp" className="w-5 h-5" />
              </a>
              <a
                href={PROFILE.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="text-ink-secondary hover:text-lime transition-colors p-1.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
              >
                <SocialIcon name="youtube" className="w-5 h-5" />
              </a>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label={copy.footer.backToTop}
              className="w-10 h-10 rounded-full bg-lime hover:bg-lime-bright text-canvas flex items-center justify-center transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ArrowUp className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
