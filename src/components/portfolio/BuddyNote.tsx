import { useEffect, useId, useRef } from "react";
import { useInView } from "motion/react";
import { Volume2 } from "lucide-react";
import { useApp } from "@/lib/app-context";
import { isVoiceSupported, speak, useSpeakingId, useVoiceEnabled } from "@/lib/voice";

interface BuddyNoteProps {
  ar: string;
  en: string;
  /** Optional pre-recorded audio (e.g. "/voice/intro-ar.mp3"); falls back to the browser voice. */
  arAudio?: string;
  enAudio?: string;
}

/**
 * A witty aside placed between sections. The floating BuddyGuide glides to the empty
 * slot on the side of this note and, when sound is on, reads the line aloud.
 */
export function BuddyNote({ ar, en, arAudio, enAudio }: BuddyNoteProps) {
  const { lang } = useApp();
  const isAr = lang === "ar";
  const text = isAr ? ar : en;
  const audioSrc = isAr ? arAudio : enAudio;

  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.9 });
  const enabled = useVoiceEnabled();
  const speakingId = useSpeakingId();
  const spoken = useRef(false);

  const isSpeaking = speakingId === id;
  const supported = isVoiceSupported();

  useEffect(() => {
    if (!enabled) {
      spoken.current = false;
      return;
    }
    if (!inView || spoken.current) return;

    // Give the guide a moment to glide over before it starts talking
    const timer = setTimeout(() => {
      spoken.current = true;
      speak(text, isAr ? "ar" : "en", { id, audioSrc });
    }, 450);
    return () => clearTimeout(timer);
  }, [enabled, inView, text, isAr, id, audioSrc]);

  return (
    <div ref={ref} className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="flex items-center gap-3">
        {/* The floating BuddyGuide parks itself on top of this slot */}
        <div data-buddy-slot="" className="h-[52px] w-[52px] shrink-0 sm:h-16 sm:w-16" />

        <p
          className={`relative rounded-2xl rounded-es-sm border bg-card/80 px-4 py-2.5 text-[13px] leading-relaxed transition-colors sm:text-sm ${
            isSpeaking
              ? "border-emerald-500/60 text-foreground"
              : "border-border text-muted-foreground"
          }`}
        >
          {text}
        </p>

        {supported && (
          <button
            type="button"
            onClick={() => speak(text, isAr ? "ar" : "en", { id, audioSrc, force: true })}
            aria-label={isAr ? "اسمع التعليق" : "Play this comment"}
            title={isAr ? "اسمع التعليق" : "Play this comment"}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-emerald-500/50 hover:text-emerald-500"
          >
            <Volume2 className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}