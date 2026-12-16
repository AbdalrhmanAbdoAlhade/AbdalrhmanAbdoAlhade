import { Pause, Volume2 } from "lucide-react";
import { useNarration } from "@/src/lib/narration";
import { useApp } from "@/src/lib/app-context";
import { Reveal } from "@/src/components/ui/Reveal";

interface SectionHeadingProps {
  id: string;
  kicker: string;
  title: string;
  sub?: string;
  guide?: string;
}

export function SectionHeading({ id, kicker, title, sub, guide }: SectionHeadingProps) {
  return (
    <Reveal className="flex max-w-3xl flex-col gap-4">
      {guide && <GuideComment section={id} text={guide} />}
      <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">{kicker}</p>
      <h2 id={`${id}-title`} className="text-balance text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {sub && <p className="text-pretty text-base leading-relaxed text-muted sm:text-lg">{sub}</p>}
    </Reveal>
  );
}

export function GuideComment({ section, text }: { section: string; text: string }) {
  const { d } = useApp();
  const n = useNarration();
  const showAudio = n.enabled && n.hasClip(section);
  const isPlaying = n.playing === section;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <p className="font-mono text-xs leading-relaxed text-muted">{text}</p>
      {showAudio && (
        <button
          type="button"
          onClick={() => (isPlaying ? n.stop() : n.play(section))}
          aria-pressed={isPlaying}
          className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-rule px-3 font-mono text-xs text-ink transition-colors hover:border-accent"
        >
          {isPlaying ? <Pause className="size-3.5" aria-hidden /> : <Volume2 className="size-3.5" aria-hidden />}
          {isPlaying ? d.narration.stop : d.narration.listen}
        </button>
      )}
      {n.failed === section && (
        <span role="status" className="font-mono text-xs text-muted">
          {d.narration.unavailable}
        </span>
      )}
    </div>
  );
}
