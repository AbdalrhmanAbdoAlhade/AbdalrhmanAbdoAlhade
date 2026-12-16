import { ArrowUp, Github, Linkedin, Youtube } from "lucide-react";
import { useApp } from "@/src/lib/app-context";
import { LINKS } from "@/src/data/site";

export function Footer() {
  const { d } = useApp();
  const social = [
    { href: LINKS.github, label: "GitHub", Icon: Github },
    { href: LINKS.linkedin, label: "LinkedIn", Icon: Linkedin },
    { href: LINKS.youtube, label: "YouTube", Icon: Youtube },
  ];

  return (
    <footer className="border-t border-rule py-10">
      <div className="wrap flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-1">
          <p className="text-sm">
            © {new Date().getFullYear()} Abdalrhman Abdo. {d.footer.rights}
          </p>
          <p className="font-mono text-xs text-muted">{d.footer.built}</p>
        </div>
        <div className="flex items-center gap-1">
          {social.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} (${d.a11y.externalLink})`}
              className="inline-flex size-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-accent-soft hover:text-ink"
            >
              <Icon className="size-5" aria-hidden />
            </a>
          ))}
          <a
            href="#top"
            aria-label={d.footer.top}
            className="ms-2 inline-flex size-10 items-center justify-center rounded-full border border-rule transition-colors hover:border-accent"
          >
            <ArrowUp className="size-4" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
