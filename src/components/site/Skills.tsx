import { useApp } from "@/src/lib/app-context";
import { TECH } from "@/src/data/site";
import { SectionHeading } from "@/src/components/ui/SectionHeading";

function Chip({ name, slug }: { name: string; slug: string | null }) {
  return (
    <li className="flex shrink-0 items-center gap-3 rounded-full border border-rule bg-surface px-5 py-3 text-ink transition-colors hover:border-accent hover:text-accent">
      {slug ? (
        <span
          aria-hidden
          className="logo-mask size-5"
          style={{ ["--logo" as string]: `url(https://cdn.simpleicons.org/${slug})` }}
        />
      ) : (
        <span aria-hidden className="size-2 rounded-full bg-accent" />
      )}
      <span dir="ltr" className="whitespace-nowrap font-mono text-sm">
        {name}
      </span>
    </li>
  );
}

export function Skills() {
  const { d } = useApp();

  return (
    <section aria-labelledby="skills-title" className="section-pad border-t border-rule">
      <div className="wrap">
        <SectionHeading id="skills" kicker={d.skills.kicker} title={d.skills.title} guide={d.guide.skills} />
      </div>

      <div
        dir="ltr"
        className="marquee mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]"
      >
        <div className="marquee-track gap-3 px-1.5">
          <ul className="flex gap-3">
            {TECH.map((t) => (
              <Chip key={t.name} {...t} />
            ))}
          </ul>
          <ul className="flex gap-3" aria-hidden>
            {TECH.map((t) => (
              <Chip key={t.name} {...t} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
