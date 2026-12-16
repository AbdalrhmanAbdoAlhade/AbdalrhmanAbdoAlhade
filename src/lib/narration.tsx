import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { NARRATION_SECTIONS } from "@/src/data/site";
import { useApp } from "@/src/lib/app-context";
import { track } from "@/src/lib/analytics";

interface NarrationValue {
  available: boolean;
  enabled: boolean;
  toggle: () => void;
  playing: string | null;
  failed: string | null;
  hasClip: (section: string) => boolean;
  play: (section: string) => void;
  stop: () => void;
}

const NarrationContext = createContext<NarrationValue | null>(null);

/*
  Plays pre-recorded clips from /audio/{lang}/{section}.mp3.
  Off by default and every play() call originates from a click, so nothing ever autoplays.
*/
export function NarrationProvider({ children }: { children: ReactNode }) {
  const { lang } = useApp();
  const [enabled, setEnabled] = useState(false);
  const [playing, setPlaying] = useState<string | null>(null);
  const [failed, setFailed] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const stop = useCallback(() => {
    audioRef.current?.pause();
    audioRef.current = null;
    setPlaying(null);
  }, []);

  useEffect(() => stop, [lang, stop]);

  const play = useCallback(
    (section: string) => {
      stop();
      setFailed(null);
      const audio = new Audio(`/audio/${lang}/${section}.mp3`);
      audio.preload = "none";
      audio.onended = () => setPlaying(null);
      audio.onerror = () => {
        setPlaying(null);
        setFailed(section);
      };
      audioRef.current = audio;
      setPlaying(section);
      audio.play().catch(() => {
        setPlaying(null);
        setFailed(section);
      });
    },
    [lang, stop],
  );

  const toggle = useCallback(() => {
    setEnabled((prev) => {
      if (prev) stop();
      track("narration_toggle", { enabled: !prev });
      return !prev;
    });
  }, [stop]);

  const value = useMemo<NarrationValue>(
    () => ({
      available: NARRATION_SECTIONS.length > 0,
      enabled,
      toggle,
      playing,
      failed,
      hasClip: (s) => NARRATION_SECTIONS.includes(s),
      play,
      stop,
    }),
    [enabled, toggle, playing, failed, play, stop],
  );

  return <NarrationContext.Provider value={value}>{children}</NarrationContext.Provider>;
}

export function useNarration() {
  const ctx = useContext(NarrationContext);
  if (!ctx) throw new Error("useNarration must be used inside NarrationProvider");
  return ctx;
}
