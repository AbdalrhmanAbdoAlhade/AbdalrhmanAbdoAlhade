import { Volume2, VolumeX } from "lucide-react";
import { useApp } from "@/lib/app-context";
import { isVoiceSupported, setVoiceEnabled, speak, useVoiceEnabled } from "@/lib/voice";

export function VoiceToggle() {
  const { lang } = useApp();
  const isAr = lang === "ar";
  const enabled = useVoiceEnabled();

  if (!isVoiceSupported()) return null;

  const toggle = () => {
    const next = !enabled;
    setVoiceEnabled(next);
    if (next) {
      // Runs inside the click handler, so the browser allows the speech to start
      speak(isAr ? "تمام، الصوت شغال." : "Sound is back on.", isAr ? "ar" : "en", { id: "guide" });
    }
  };

  const label = enabled
    ? isAr
      ? "كتم الصوت"
      : "Mute sound"
    : isAr
      ? "تشغيل الصوت"
      : "Turn sound on";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      aria-pressed={enabled}
      title={label}
      className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] start-4 z-40 flex h-11 items-center gap-2 rounded-full border px-4 text-xs font-bold shadow-lg backdrop-blur-md transition-all active:scale-95 sm:bottom-6 sm:start-6 ${
        enabled
          ? "border-emerald-500 bg-emerald-500 text-emerald-950 hover:bg-emerald-400"
          : "border-emerald-500/40 bg-card/90 text-emerald-600 hover:bg-emerald-500 hover:text-emerald-950 dark:text-emerald-400"
      }`}
    >
      {enabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
      <span>{enabled ? (isAr ? "الصوت شغال" : "Sound on") : isAr ? "الصوت مكتوم" : "Muted"}</span>
    </button>
  );
}