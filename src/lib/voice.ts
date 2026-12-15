import { useSyncExternalStore } from "react";

export type VoiceLang = "ar" | "en";
type Listener = () => void;

interface SpeakOptions {
  id?: string;
  force?: boolean;
}

const GESTURE_EVENTS = ["pointerdown", "keydown", "touchend", "click"] as const;
const listeners = new Set<Listener>();

let enabled = false;
let introBlocking = false;
let speakingId: string | null = null;
let speakingProgress = 0;
let voiceNotice: string | null = null;
let gestureSeen = false;
let pending: { text: string; lang: VoiceLang; options: SpeakOptions } | null = null;
let speakToken = 0;

// Keep active utterance in module scope so Chromium GC cannot drop mid-speech events
let activeUtterance: SpeechSynthesisUtterance | null = null;
let startDelayTimer: ReturnType<typeof setTimeout> | null = null;
let startupWatchdogTimer: ReturnType<typeof setTimeout> | null = null;
let watchdogTimer: ReturnType<typeof setTimeout> | null = null;
let progressTimer: ReturnType<typeof setInterval> | null = null;
let voicesWaitTimer: ReturnType<typeof setTimeout> | null = null;
let chunkPauseTimer: ReturnType<typeof setTimeout> | null = null;

const voiceCache: Partial<Record<VoiceLang, SpeechSynthesisVoice[]>> = {};
const preferredVoiceURI: Partial<Record<VoiceLang, string>> = {};

try {
  const savedAr = localStorage.getItem("portfolio_voice_ar");
  const savedEn = localStorage.getItem("portfolio_voice_en");
  if (savedAr) preferredVoiceURI.ar = savedAr;
  if (savedEn) preferredVoiceURI.en = savedEn;
} catch {
  // ignore
}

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

export function setIntroBlocking(blocking: boolean) {
  introBlocking = blocking;
  if (blocking) {
    pending = null;
  }
}

export function isIntroBlocking(): boolean {
  return introBlocking;
}

export function armVoiceFromGesture() {
  gestureSeen = true;
}

function isArmed(): boolean {
  const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } })
    .userActivation;
  return gestureSeen || Boolean(ua?.hasBeenActive);
}

export function clearVoiceNotice() {
  if (voiceNotice !== null) {
    voiceNotice = null;
    emit();
  }
}

/**
 * Normalizes mixed technical terms, diacritics, and punctuation so Arabic & English
 * TTS engines sound smooth, natural, and human-like without robotic stutters.
 */
export function prepareSpeechText(raw: string, lang: VoiceLang): string {
  let out = raw.trim();
  if (!out) return "";

  const comma = lang === "ar" ? "، " : ", ";
  out = out
    .replace(/[—–]+/g, comma)
    .replace(/\s*·\s*/g, comma)
    .replace(/\s*\/\s*/g, lang === "ar" ? " و " : " and ")
    .replace(/[()[\]"]/g, " ")
    .replace(/\s*:\s*/g, comma);

  if (lang === "ar") {
    const arMap: Array<[RegExp, string]> = [
      [/بـ\s*Laravel/gi, "بلارافيل"],
      [/بالـ\s*Laravel/gi, "بلارافيل"],
      [/\bLaravel\b/gi, "لارافيل"],
      [/\bPHP\s*8\+/gi, "بي إتش بي ثمانية"],
      [/\bPHP\b/gi, "بي إتش بي"],
      [/\bMVC\b/gi, "إم في سي"],
      [/\bGo\s*Golang\b/gi, "جو لانج"],
      [/\bGolang\b/gi, "جو لانج"],
      [/\bGo\b/g, "جو"],
      [/\bNext\.?js\b/gi, "نكست جي إس"],
      [/\bNestJS\b/gi, "نست جي إس"],
      [/\bNode\.?js\b/gi, "نود جي إس"],
      [/\bExpress\.?js\b/gi, "إكسبريس"],
      [/\bReact\b/gi, "ريأكت"],
      [/\bTypeScript\b/gi, "تايب سكريبت"],
      [/\bJavaScript\b/gi, "جافا سكريبت"],
      [/\bMulti-Tenancy\b/gi, "تعدد المستأجرين"],
      [/\bMulti-Tenant\b/gi, "متعدد المستأجرين"],
      [/\bMulti-Vendor\b/gi, "متعدد البائعين"],
      [/\bRBAC\b/gi, "نظام الصلاحيات الدقيق"],
      [/\bZATCA\b/gi, "هيئة الزكاة والضريبة والجمارك"],
      [/\bSaaS\b/gi, "البرمجيات السحابية"],
      [/\bERP\b/gi, "تخطيط موارد المؤسسات"],
      [/\bRESTful\s+APIs?\b/gi, "واجهات البرمجة"],
      [/\bREST\s+APIs?\b/gi, "واجهات البرمجة"],
      [/\bAPIs?\b/gi, "واجهات البرمجة"],
      [/\bCI\s+و\s+CD\b/gi, "التكامل والنشر المستمر"],
      [/\bDocker\b/gi, "دوكر"],
      [/\bGitHub\b/gi, "جيت هاب"],
      [/\bWhatsApp\b/gi, "واتساب"],
      [/\bDouble-Entry\b/gi, "القيد المزدوج"],
      [/\bPostgreSQL\b/gi, "بوستجرس"],
      [/\bMySQL\b/gi, "ماي إس كيو إل"],
      [/\bRedis\b/gi, "ريديس"],
      [/\bSanctum\b/gi, "سانكتوم"],
      [/\bFirebase\b/gi, "فايربيز"],
      [/\bFCM\b/gi, "إف سي إم"],
      [/\bGPS\b/gi, "جي بي إس"],
      [/\bEdfaPay\b/gi, "إدفع باي"],
      [/\bFlutter\b/gi, "فلاتر"],
      [/\bGoogle Play\b/gi, "جوجل بلاي"],
      [/\bBillPro\s*SA\b/gi, "بيل برو السعودية"],
      [/\bSOUQNA\s*SA\b/gi, "سوقنا السعودية"],
      [/\bQuickCart\b/gi, "كويك كارت"],
      [/\bUMQ\b/gi, "أُمَق"],
      [/\bFAZ\b/gi, "فاز"],
      [/\bDurar\b/gi, "درر"],
      [/\bWeb\s*&\s*Mobile\b/gi, "الويب والجوال"],
      [/\bZH-Zephyr\b/gi, "زد إتش زيفير"],
    ];
    for (const [pattern, replacement] of arMap) {
      out = out.replace(pattern, replacement);
    }

    // Remove Arabic tatweel & partial diacritics that make TTS voices hesitate or misread
    out = out
      .replace(/\u0640/g, "")
      .replace(/[\u064B-\u065F\u0670]/g, "");
  } else {
    const enMap: Array<[RegExp, string]> = [
      [/\bZATCA\b/g, "Zatka"],
      [/\bSaaS\b/g, "Sass"],
      [/\bRBAC\b/g, "role-based access control"],
      [/\bAPI\b/g, "A P I"],
      [/\bAPIs\b/g, "A P Is"],
      [/\bPostgreSQL\b/gi, "Postgres Q L"],
      [/\bCI\s+and\s+CD\b/gi, "C I C D"],
    ];
    for (const [pattern, replacement] of enMap) {
      out = out.replace(pattern, replacement);
    }
  }

  return out
    .replace(/\s*،\s*،+/g, "، ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Splits spoken text into natural breath-sized clauses so the TTS engine
 * produces realistic pauses and avoids Chromium's mid-utterance drop bug.
 */
function splitSpeechChunks(text: string): string[] {
  const parts = text
    .split(/(?<=[.!?؟،؛])\s+/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (parts.length <= 1) return [text];

  // Merge very short fragments (< 18 chars) with neighbor so pauses feel natural
  const merged: string[] = [];
  for (const part of parts) {
    const prev = merged[merged.length - 1];
    if (prev && (prev.length < 22 || part.length < 18)) {
      merged[merged.length - 1] = `${prev} ${part}`;
    } else {
      merged.push(part);
    }
  }
  return merged;
}

function isNeuralVoice(v: SpeechSynthesisVoice): boolean {
  return /online\s*\(natural\)|natural|neural|wavenet|studio|enhanced|premium|siri|google/i.test(
    v.name,
  );
}

function scoreVoice(v: SpeechSynthesisVoice, lang: VoiceLang): number {
  const l = v.lang.toLowerCase().replace("_", "-");
  if (!l.startsWith(lang)) return -1;
  let score = 0;

  if (lang === "ar") {
    score += l === "ar-eg" ? 30 : l === "ar-sa" ? 28 : l === "ar-ae" ? 22 : 14;
    if (
      /salma|shakir|hamed|zariyah|rana|bassel|amina|jamal|laila|tariq|maged|fatima|hamdan|omar|layla|noura|fahed|moaz|mariam|ismael/i.test(
        v.name,
      )
    ) {
      score += 36;
    }
    if (/hoda|naayf/i.test(v.name)) {
      // Legacy robotic Windows SAPI5 voices — keep only as fallback
      score -= 40;
    }
  } else {
    score += l === "en-us" ? 30 : l === "en-gb" ? 24 : 14;
    if (/aria|jenny|guy|ava|andrew|emma|brian|samantha|daniel|libby|sonia|ryan/i.test(v.name)) {
      score += 36;
    }
  }

  if (/online\s*\(natural\)|natural|neural|wavenet|studio/i.test(v.name)) score += 95;
  else if (/enhanced|premium|siri/i.test(v.name)) score += 70;
  if (/google/i.test(v.name)) score += 40;
  if (!v.localService) score += 25;
  if (/espeak|mbrola/i.test(v.name)) score -= 90;

  return score;
}

function rankVoices(lang: VoiceLang): SpeechSynthesisVoice[] {
  const cached = voiceCache[lang];
  if (cached && cached.length > 0) return cached;

  const voices = window.speechSynthesis.getVoices();
  const scored: Array<{ voice: SpeechSynthesisVoice; score: number }> = [];

  for (const v of voices) {
    const s = scoreVoice(v, lang);
    if (s >= 0) {
      const pref = preferredVoiceURI[lang];
      scored.push({
        voice: v,
        score: pref && v.voiceURI === pref ? s + 500 : s,
      });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  const ranked = scored.map((item) => item.voice);
  if (ranked.length > 0) {
    voiceCache[lang] = ranked;
  }
  return ranked;
}

const EMPTY_VOICES: SpeechSynthesisVoice[] = [];

export function getAvailableVoices(lang: VoiceLang): SpeechSynthesisVoice[] {
  if (!isVoiceSupported()) return EMPTY_VOICES;
  const list = rankVoices(lang);
  return list.length > 0 ? list : EMPTY_VOICES;
}

export function getPreferredVoiceURI(lang: VoiceLang): string | null {
  return preferredVoiceURI[lang] ?? null;
}

export function setPreferredVoiceURI(lang: VoiceLang, voiceURI: string | null) {
  if (voiceURI) {
    preferredVoiceURI[lang] = voiceURI;
  } else {
    delete preferredVoiceURI[lang];
  }
  delete voiceCache[lang];
  try {
    const key = lang === "ar" ? "portfolio_voice_ar" : "portfolio_voice_en";
    if (voiceURI) localStorage.setItem(key, voiceURI);
    else localStorage.removeItem(key);
  } catch {
    // ignore
  }
  emit();
}

function clearTimers() {
  if (startDelayTimer) {
    clearTimeout(startDelayTimer);
    startDelayTimer = null;
  }
  if (startupWatchdogTimer) {
    clearTimeout(startupWatchdogTimer);
    startupWatchdogTimer = null;
  }
  if (watchdogTimer) {
    clearTimeout(watchdogTimer);
    watchdogTimer = null;
  }
  if (progressTimer) {
    clearInterval(progressTimer);
    progressTimer = null;
  }
  if (voicesWaitTimer) {
    clearTimeout(voicesWaitTimer);
    voicesWaitTimer = null;
  }
  if (chunkPauseTimer) {
    clearTimeout(chunkPauseTimer);
    chunkPauseTimer = null;
  }
}

function halt(): boolean {
  clearTimers();
  activeUtterance = null;
  let wasActive = false;
  if (isVoiceSupported()) {
    try {
      wasActive = window.speechSynthesis.speaking || window.speechSynthesis.pending;
      if (wasActive) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // ignore
    }
  }
  if (speakingId !== null || speakingProgress !== 0) {
    speakingId = null;
    speakingProgress = 0;
    emit();
  }
  return wasActive;
}

export function stopSpeaking() {
  speakToken += 1;
  pending = null;
  halt();
}

export function getSpeakingId(): string | null {
  return speakingId;
}

function dispatchSpeech(rawText: string, lang: VoiceLang, options: SpeakOptions, token: number) {
  if (token !== speakToken || !isVoiceSupported()) return;

  const spokenText = prepareSpeechText(rawText, lang);
  if (!spokenText) return;

  const candidates = rankVoices(lang);
  if (candidates.length === 0) {
    voiceNotice =
      lang === "ar"
        ? "المتصفح الحالي لا يحتوي على صوت عربي مثبّت. افتح الموقع في Microsoft Edge للحصول على صوت عربي بشري طبيعي، أو بدّل إلى الإنجليزية."
        : "No English speech synthesis voice was found on this browser.";
    speakingId = null;
    speakingProgress = 0;
    emit();
    return;
  }

  voiceNotice = null;
  const id = options.id ?? null;
  const chunks = splitSpeechChunks(spokenText);
  const totalChars = Math.max(1, spokenText.length);

  try {
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
  } catch {
    // ignore
  }

  speakingId = id;
  speakingProgress = 0.04;
  emit();

  const finish = () => {
    if (token !== speakToken) return;
    clearTimers();
    activeUtterance = null;
    speakingId = null;
    speakingProgress = 0;
    emit();
  };

  let candidateIdx = 0;
  let chunkIdx = 0;
  let charsBeforeChunk = 0;

  const speakChunk = () => {
    if (token !== speakToken) return;
    if (chunkIdx >= chunks.length) {
      finish();
      return;
    }

    const chunkText = chunks[chunkIdx];
    const voice = candidates[candidateIdx];
    const neural = voice ? isNeuralVoice(voice) : false;

    const utterance = new SpeechSynthesisUtterance(chunkText);
    activeUtterance = utterance;

    utterance.lang = voice?.lang || (lang === "ar" ? "ar-EG" : "en-US");
    if (voice) utterance.voice = voice;

    if (lang === "ar") {
      utterance.rate = neural ? 0.96 : 0.92;
      utterance.pitch = neural ? 1.0 : 1.02;
    } else {
      utterance.rate = neural ? 0.98 : 0.96;
      utterance.pitch = 1.0;
    }
    utterance.volume = 1;

    const estChunkMs = Math.max(1600, chunkText.length * (lang === "ar" ? 80 : 66));
    const totalEstMs = Math.max(2400, totalChars * (lang === "ar" ? 80 : 66));
    let started = false;
    let startedAt = 0;
    let boundaryReceived = false;

    const tryFallbackVoice = () => {
      if (token !== speakToken) return;
      clearTimers();
      candidateIdx += 1;
      if (candidateIdx < candidates.length) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // ignore
        }
        startDelayTimer = setTimeout(() => {
          if (token === speakToken) speakChunk();
        }, 80);
      } else {
        if (lang === "ar") {
          voiceNotice =
            "تعذّر تشغيل الصوت العربي في هذا المتصفح. جرّب فتح الموقع في Microsoft Edge لصوت عربي بشري طبيعي.";
        }
        finish();
      }
    };

    // Guard against silent Chromium voice hangs where onstart never fires
    startupWatchdogTimer = setTimeout(() => {
      if (!started && token === speakToken) {
        tryFallbackVoice();
      }
    }, 2200);

    utterance.onstart = () => {
      if (token !== speakToken) return;
      started = true;
      if (startupWatchdogTimer) {
        clearTimeout(startupWatchdogTimer);
        startupWatchdogTimer = null;
      }
      startedAt = performance.now();
      speakingId = id;
      speakingProgress = Math.max(0.06, Math.min(0.96, charsBeforeChunk / totalChars));
      emit();

      if (progressTimer) clearInterval(progressTimer);
      progressTimer = setInterval(() => {
        if (token !== speakToken || boundaryReceived) return;
        const elapsed = performance.now() - startedAt;
        const chunkFrac = Math.min(0.96, elapsed / estChunkMs);
        const overall = (charsBeforeChunk + chunkFrac * chunkText.length) / totalChars;
        const next = Math.min(0.98, Math.max(0.06, overall));
        if (Math.abs(next - speakingProgress) > 0.025) {
          speakingProgress = next;
          emit();
        }
      }, 85);
    };

    utterance.onboundary = (event) => {
      if (token !== speakToken) return;
      if (typeof event.charIndex === "number") {
        boundaryReceived = true;
        const overall = (charsBeforeChunk + event.charIndex + 3) / totalChars;
        speakingProgress = Math.min(1, Math.max(0.06, overall));
        emit();
      }
    };

    utterance.onend = () => {
      if (token !== speakToken) return;
      if (progressTimer) {
        clearInterval(progressTimer);
        progressTimer = null;
      }
      if (startupWatchdogTimer) {
        clearTimeout(startupWatchdogTimer);
        startupWatchdogTimer = null;
      }
      if (watchdogTimer) {
        clearTimeout(watchdogTimer);
        watchdogTimer = null;
      }

      charsBeforeChunk += chunkText.length + 1;
      chunkIdx += 1;

      if (chunkIdx < chunks.length) {
        // Brief natural breath pause between sentences
        chunkPauseTimer = setTimeout(() => {
          if (token === speakToken) speakChunk();
        }, 120);
      } else {
        finish();
      }
    };

    utterance.onerror = (ev) => {
      if (token !== speakToken) return;
      const err = (ev as SpeechSynthesisErrorEvent).error;
      if (err === "not-allowed") {
        gestureSeen = false;
        pending = { text: rawText, lang, options };
        finish();
        return;
      }
      if (err === "interrupted" || err === "canceled") {
        finish();
        return;
      }
      tryFallbackVoice();
    };

    if (watchdogTimer) clearTimeout(watchdogTimer);
    watchdogTimer = setTimeout(finish, totalEstMs + 5000);

    window.speechSynthesis.speak(utterance);
  };

  speakChunk();
}

function play(rawText: string, lang: VoiceLang, options: SpeakOptions) {
  if (!isVoiceSupported()) return;

  speakToken += 1;
  const token = speakToken;
  const hadActiveSpeech = halt();

  const runAfterVoices = () => {
    if (token !== speakToken) return;
    // Wait for voices matching `lang` (even if other OS voices like en-US are already loaded)
    if (rankVoices(lang).length > 0) {
      dispatchSpeech(rawText, lang, options, token);
      return;
    }

    let settled = false;
    const settle = () => {
      if (settled) return;
      settled = true;
      window.speechSynthesis.removeEventListener("voiceschanged", onVoices);
      if (voicesWaitTimer) {
        clearTimeout(voicesWaitTimer);
        voicesWaitTimer = null;
      }
      delete voiceCache.ar;
      delete voiceCache.en;
      dispatchSpeech(rawText, lang, options, token);
    };

    const onVoices = () => {
      if (rankVoices(lang).length > 0) {
        settle();
      }
    };

    window.speechSynthesis.addEventListener("voiceschanged", onVoices);
    voicesWaitTimer = setTimeout(settle, 900);
  };

  // Chromium bug workaround: wait ~100ms after cancel() so the new utterance is not dropped
  if (hadActiveSpeech) {
    startDelayTimer = setTimeout(runAfterVoices, 105);
  } else {
    runAfterVoices();
  }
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

export function toggleSpeak(text: string, lang: VoiceLang, id: string) {
  armVoiceFromGesture();
  if (speakingId === id) {
    stopSpeaking();
    return;
  }
  speak(text, lang, { id, force: true });
}

export function setVoiceEnabled(on: boolean) {
  armVoiceFromGesture();
  enabled = on;
  if (!on) {
    stopSpeaking();
    voiceNotice = null;
  }
  emit();
}

export function useVoiceEnabled(): boolean {
  return useSyncExternalStore(subscribe, () => enabled, () => false);
}

export function useSpeakingId(): string | null {
  return useSyncExternalStore(subscribe, () => speakingId, () => null);
}

export function useSpeakingProgress(): number {
  return useSyncExternalStore(subscribe, () => speakingProgress, () => 0);
}

export function useVoiceNotice(): string | null {
  return useSyncExternalStore(subscribe, () => voiceNotice, () => null);
}

export function useAvailableVoices(lang: VoiceLang): SpeechSynthesisVoice[] {
  return useSyncExternalStore(
    subscribe,
    () => getAvailableVoices(lang),
    () => EMPTY_VOICES,
  );
}

if (typeof window !== "undefined") {
  const onGesture = () => {
    gestureSeen = true;
    GESTURE_EVENTS.forEach((type) => window.removeEventListener(type, onGesture, true));
    if (pending && !introBlocking) {
      const p = pending;
      pending = null;
      if (enabled || p.options.force) play(p.text, p.lang, p.options);
    }
  };
  GESTURE_EVENTS.forEach((type) =>
    window.addEventListener(type, onGesture, { capture: true, passive: true }),
  );
  if (isVoiceSupported()) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.addEventListener("voiceschanged", () => {
      delete voiceCache.ar;
      delete voiceCache.en;
      if (rankVoices("ar").length > 0 && voiceNotice) {
        voiceNotice = null;
      }
      emit();
    });
  }
}
