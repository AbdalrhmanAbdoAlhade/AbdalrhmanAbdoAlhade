import { useSyncExternalStore } from "react";

export type VoiceLang = "ar" | "en";

type Listener = () => void;

interface SpeakOptions {
  id?: string;
  /** Speak even when the global sound toggle is off (e.g. an explicit click on the buddy). */
  force?: boolean;
  /** Optional pre-recorded audio file; used instead of the browser voice when provided. */
  audioSrc?: string;
}

interface Pending {
  text: string;
  lang: VoiceLang;
  options: SpeakOptions;
}

const PREF_KEY = "portfolio_voice";
const GESTURE_EVENTS = ["pointerdown", "keydown", "touchend", "click"] as const;

const listeners = new Set<Listener>();

function readEnabled(): boolean {
  try {
    // Sound is ON by default; only an explicit mute is remembered.
    return localStorage.getItem(PREF_KEY) !== "off";
  } catch {
    return true;
  }
}

function writeEnabled(on: boolean) {
  try {
    localStorage.setItem(PREF_KEY, on ? "on" : "off");
  } catch {
    // storage may be blocked; the choice just won't persist
  }
}

let enabled = typeof window !== "undefined" ? readEnabled() : false;
let speakingId: string | null = null;
let gestureSeen = false;
let pending: Pending | null = null;
let currentAudio: HTMLAudioElement | null = null;
let speakToken = 0;
const voiceCache: Partial<Record<VoiceLang, SpeechSynthesisVoice | null>> = {};

function emit() {
  listeners.forEach((l) => l());
}

function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function isVoiceSupported(): boolean {
  return (
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof SpeechSynthesisUtterance !== "undefined"
  );
}

/**
 * Browsers refuse to speak until the visitor has interacted with the page.
 * Before that, requests are parked and played on the very first gesture.
 */
function isArmed(): boolean {
  const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } })
    .userActivation;
  return gestureSeen || Boolean(ua?.hasBeenActive);
}

function scoreVoice(v: SpeechSynthesisVoice, lang: VoiceLang): number {
  const l = v.lang.toLowerCase().replace("_", "-");
  if (!l.startsWith(lang)) return -1;

  let score = 0;
  if (lang === "ar") score += l === "ar-eg" ? 30 : l === "ar-sa" ? 20 : 10;
  else score += l === "en-us" ? 30 : l === "en-gb" ? 20 : 10;

  // Neural / enhanced / network voices sound far better than the default robotic ones
  if (/natural|neural|online|enhanced|premium|siri/i.test(v.name)) score += 40;
  if (/google/i.test(v.name)) score += 25;
  if (!v.localService) score += 15;
  if (/espeak/i.test(v.name)) score -= 50;
  return score;
}

function pickVoice(lang: VoiceLang): SpeechSynthesisVoice | undefined {
  const cached = voiceCache[lang];
  if (cached) return cached;

  let best: SpeechSynthesisVoice | undefined;
  let bestScore = -1;
  for (const v of window.speechSynthesis.getVoices()) {
    const s = scoreVoice(v, lang);
    if (s > bestScore) {
      bestScore = s;
      best = v;
    }
  }
  if (best) voiceCache[lang] = best;
  return best;
}

function whenVoicesReady(): Promise<void> {
  const synth = window.speechSynthesis;
  if (synth.getVoices().length > 0) return Promise.resolve();
  return new Promise((resolve) => {
    const done = () => {
      synth.removeEventListener("voiceschanged", done);
      resolve();
    };
    synth.addEventListener("voiceschanged", done);
    setTimeout(done, 800);
  });
}

function halt() {
  if (isVoiceSupported()) window.speechSynthesis.cancel();
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
  if (speakingId !== null) {
    speakingId = null;
    emit();
  }
}

export function stopSpeaking() {
  speakToken += 1;
  pending = null;
  halt();
}

function speakWithBrowserVoice(text: string, lang: VoiceLang, id: string | null, token: number) {
  if (token !== speakToken) return;

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang === "ar" ? "ar-EG" : "en-US";
  utterance.rate = lang === "ar" ? 1.05 : 1.1; // a touch faster than default: snappy, still clear
  utterance.pitch = 1;
  utterance.volume = 1;

  const voice = pickVoice(lang);
  if (voice) utterance.voice = voice;

  utterance.onstart = () => {
    if (token !== speakToken) return;
    speakingId = id;
    emit();
  };
  const finish = () => {
    if (token !== speakToken) return;
    speakingId = null;
    emit();
  };
  utterance.onend = finish;
  utterance.onerror = finish;

  window.speechSynthesis.speak(utterance);
}

function play(text: string, lang: VoiceLang, options: SpeakOptions) {
  speakToken += 1;
  const token = speakToken;
  halt();

  const id = options.id ?? null;

  const useBrowserVoice = () => {
    if (!isVoiceSupported()) return;
    if (window.speechSynthesis.getVoices().length > 0) {
      speakWithBrowserVoice(text, lang, id, token);
    } else {
      void whenVoicesReady().then(() => speakWithBrowserVoice(text, lang, id, token));
    }
  };

  if (options.audioSrc) {
    const audio = new Audio(options.audioSrc);
    currentAudio = audio;
    audio.onplaying = () => {
      if (token !== speakToken) return;
      speakingId = id;
      emit();
    };
    const finish = () => {
      if (token !== speakToken) return;
      currentAudio = null;
      speakingId = null;
      emit();
    };
    audio.onended = finish;
    audio.onerror = () => {
      if (token !== speakToken) return;
      currentAudio = null;
      useBrowserVoice();
    };
    audio.play().catch(() => {
      if (token !== speakToken) return;
      currentAudio = null;
      useBrowserVoice();
    });
    return;
  }

  useBrowserVoice();
}

export function speak(text: string, lang: VoiceLang, options: SpeakOptions = {}) {
  if (!isVoiceSupported()) return;
  if (!enabled && !options.force) return;

  if (!isArmed()) {
    pending = { text, lang, options };
    return;
  }
  play(text, lang, options);
}

export function setVoiceEnabled(on: boolean) {
  if (!isVoiceSupported()) return;
  enabled = on;
  writeEnabled(on);
  if (!on) stopSpeaking();
  emit();
}

export function useVoiceEnabled(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => enabled,
    () => false,
  );
}

export function useSpeakingId(): string | null {
  return useSyncExternalStore(
    subscribe,
    () => speakingId,
    () => null,
  );
}

// ---- one-time browser setup -------------------------------------------------

if (typeof window !== "undefined") {
  const onGesture = () => {
    gestureSeen = true;
    GESTURE_EVENTS.forEach((type) => window.removeEventListener(type, onGesture, true));

    if (pending) {
      const p = pending;
      pending = null;
      if (enabled || p.options.force) play(p.text, p.lang, p.options);
    }
  };
  GESTURE_EVENTS.forEach((type) =>
    window.addEventListener(type, onGesture, { capture: true, passive: true }),
  );

  if (isVoiceSupported()) {
    // Warm the voice list early so the first line starts instantly
    window.speechSynthesis.getVoices();
    window.speechSynthesis.addEventListener("voiceschanged", () => {
      delete voiceCache.ar;
      delete voiceCache.en;
    });
  }
}