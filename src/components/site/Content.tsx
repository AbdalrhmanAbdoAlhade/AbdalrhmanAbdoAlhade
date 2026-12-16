import { ArrowUpRight, Play, Youtube } from "lucide-react";
import { useApp } from "@/src/lib/app-context";
import { LINKS, VIDEO_IDS } from "@/src/data/site";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { Reveal } from "@/src/components/ui/Reveal";

export function Content() {
  const { d } = useApp();

  return (
    <section id="content" aria-labelledby="content-title" className="section-pad border-t border-rule">
      <div className="wrap flex flex-col gap-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="content"
            kicker={d.content.kicker}
            title={d.content.title}
            sub={d.content.sub}
            guide={d.guide.content}
          />
          <a
            href={LINKS.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 w-fit shrink-0 items-center gap-2 rounded-full border border-rule px-5 text-sm font-semibold transition-colors hover:border-accent"
          >
            <Youtube className="size-4" aria-hidden />
            {d.content.channel}
            <span className="sr-only">({d.a11y.externalLink})</span>
          </a>
        </div>

        <ul className="grid gap-4 md:grid-cols-3">
          {d.content.videos.map((v, i) => {
            const id = VIDEO_IDS[i];
            const href = id ? `https://www.youtube.com/watch?v=${id}` : LINKS.youtube;
            return (
              <li key={v.title}>
                <Reveal delay={i * 0.06}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-rule bg-surface transition-colors hover:border-accent"
                  >
                    <div className="relative flex aspect-video items-center justify-center bg-terminal">
                      {id && (
                        <img
                          src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          width={480}
                          height={360}
                          className="absolute inset-0 size-full object-cover opacity-80"
                        />
                      )}
                      <span className="relative inline-flex size-14 items-center justify-center rounded-full bg-accent text-accent-ink transition-transform duration-300 group-hover:scale-110">
                        <Play className="size-6 fill-current" aria-hidden />
                      </span>
                    </div>
                    <div className="flex items-start justify-between gap-3 p-5">
                      <h3 className="text-pretty font-semibold leading-relaxed">{v.title}</h3>
                      <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted rtl:-scale-x-100" aria-hidden />
                    </div>
                    <span className="sr-only">
                      {d.content.watch} ({d.a11y.externalLink})
                    </span>
                  </a>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
