import { useState } from "react";
import { ImageOff } from "lucide-react";
import { useApp } from "@/src/lib/app-context";
import type { CaseStudyMeta } from "@/src/data/site";
import { cn } from "@/src/lib/utils";

interface Props {
  study: CaseStudyMeta;
  alt: string;
  className?: string;
}

export function CaseStudyImage({ study, alt, className }: Props) {
  const { d } = useApp();
  const [failed, setFailed] = useState(false);

  if (!study.image || failed) {
    return (
      <div
        className={cn(
          "hero-grid-bg flex flex-col items-center justify-center gap-2 bg-accent-soft text-muted",
          className,
        )}
      >
        <ImageOff className="size-6" aria-hidden />
        <span className="font-mono text-xs">{d.work.imagePlaceholder}</span>
      </div>
    );
  }

  return (
    <div className={cn("overflow-hidden bg-canvas", className)}>
      <img
        src={study.image}
        alt={alt}
        loading="lazy"
        decoding="async"
        width={1280}
        height={720}
        onError={() => setFailed(true)}
        className="size-full object-cover object-top transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
      />
    </div>
  );
}
