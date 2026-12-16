import { useState, type FormEvent } from "react";
import { CheckCircle2, Download, Linkedin, Loader2, Mail, MessageCircle, Send } from "lucide-react";
import { useApp } from "@/src/lib/app-context";
import { track } from "@/src/lib/analytics";
import { LINKS } from "@/src/data/site";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { cn } from "@/src/lib/utils";

type Field = "name" | "email" | "projectType" | "budget" | "message";
type Status = "idle" | "sending" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Contact() {
  const { d, lang } = useApp();
  const f = d.contact.form;
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});

  function validate(data: Record<Field, string>) {
    const e: Partial<Record<Field, string>> = {};
    if (data.name.trim().length < 2) e.name = f.errors.name;
    if (!EMAIL_RE.test(data.email.trim())) e.email = f.errors.email;
    if (!data.projectType) e.projectType = f.errors.projectType;
    if (!data.budget) e.budget = f.errors.budget;
    if (data.message.trim().length < 20) e.message = f.errors.message;
    return e;
  }

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const data = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      projectType: String(fd.get("projectType") ?? ""),
      budget: String(fd.get("budget") ?? ""),
      message: String(fd.get("message") ?? ""),
    };
    const found = validate(data);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    track("form_submit", { projectType: data.projectType, budget: data.budget });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, website: String(fd.get("website") ?? ""), lang }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("success");
      track("form_success");
      form.reset();
    } catch {
      setStatus("error");
      track("form_error");
    }
  }

  const input =
    "w-full rounded-xl border border-rule bg-canvas px-4 py-3 text-base text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none aria-[invalid=true]:border-[#e5484d]";

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-pad border-t border-rule">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div className="flex flex-col gap-10">
          <SectionHeading
            id="contact"
            kicker={d.contact.kicker}
            title={d.contact.title}
            sub={d.contact.sub}
            guide={d.guide.contact}
          />

          <div className="flex flex-col gap-4">
            <p className="font-mono text-xs text-muted">{d.contact.direct}</p>
            <ul className="flex flex-col gap-2">
              <DirectLink
                href={LINKS.whatsapp}
                icon={<MessageCircle className="size-5" aria-hidden />}
                label={d.contact.whatsapp}
                value="+20 102 340 2756"
                channel="whatsapp"
                external
              />
              <DirectLink
                href={`mailto:${LINKS.email}`}
                icon={<Mail className="size-5" aria-hidden />}
                label={d.contact.email}
                value={LINKS.email}
                channel="email"
              />
              <DirectLink
                href={LINKS.linkedin}
                icon={<Linkedin className="size-5" aria-hidden />}
                label={d.contact.linkedin}
                value="abdalrhman-abdalnabe"
                channel="linkedin"
                external
              />
            </ul>
            <a
              href={LINKS.cv}
              download
              onClick={() => track("cv_download")}
              className="inline-flex min-h-12 w-fit items-center gap-2 rounded-full border border-rule px-6 text-sm font-semibold transition-colors hover:border-accent"
            >
              <Download className="size-4" aria-hidden />
              {d.contact.cv}
            </a>
          </div>
        </div>

        <div className="rounded-[var(--radius-card)] border border-rule bg-surface p-6 sm:p-8">
          {status === "success" ? (
            <div role="status" className="flex min-h-96 flex-col items-center justify-center gap-4 text-center">
              <CheckCircle2 className="size-12 text-accent" aria-hidden />
              <p className="max-w-sm text-pretty text-lg leading-relaxed">{f.success}</p>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} className="flex flex-col gap-5">
              {/* honeypot: hidden from people, filled by bots */}
              <div aria-hidden className="absolute -start-[9999px] size-px overflow-hidden">
                <label>
                  Website
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Labeled id="name" label={f.name} error={errors.name}>
                  <input id="name" name="name" autoComplete="name" maxLength={100} className={input} {...aria("name", errors)} />
                </Labeled>
                <Labeled id="email" label={f.email} error={errors.email}>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    dir="ltr"
                    autoComplete="email"
                    maxLength={200}
                    className={cn(input, "text-start")}
                    {...aria("email", errors)}
                  />
                </Labeled>
                <Labeled id="projectType" label={f.projectType} error={errors.projectType}>
                  <select id="projectType" name="projectType" defaultValue="" className={input} {...aria("projectType", errors)}>
                    <option value="" disabled>
                      {f.choose}
                    </option>
                    {f.projectTypes.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </Labeled>
                <Labeled id="budget" label={f.budget} error={errors.budget}>
                  <select id="budget" name="budget" defaultValue="" className={input} {...aria("budget", errors)}>
                    <option value="" disabled>
                      {f.choose}
                    </option>
                    {f.budgets.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </Labeled>
              </div>

              <Labeled id="message" label={f.message} error={errors.message} hint={f.messageHint}>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  maxLength={4000}
                  className={cn(input, "resize-y")}
                  {...aria("message", errors, true)}
                />
              </Labeled>

              {status === "error" && (
                <p role="alert" className="rounded-xl border border-[#e5484d]/40 bg-[#e5484d]/10 px-4 py-3 text-sm leading-relaxed">
                  {f.error}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-ink transition-shadow hover:accent-glow disabled:opacity-70"
              >
                {status === "sending" ? (
                  <Loader2 className="size-4 animate-spin" aria-hidden />
                ) : (
                  <Send className="size-4 rtl:-scale-x-100" aria-hidden />
                )}
                {status === "sending" ? f.sending : f.submit}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function aria(id: Field, errors: Partial<Record<Field, string>>, hint = false) {
  const describedBy = [errors[id] && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(" ");
  return {
    "aria-invalid": errors[id] ? true : undefined,
    "aria-describedby": describedBy || undefined,
    required: true,
  };
}

function Labeled({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-xs leading-relaxed text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-sm text-[#e5484d]">
          {error}
        </p>
      )}
    </div>
  );
}

function DirectLink({
  href,
  icon,
  label,
  value,
  channel,
  external,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  value: string;
  channel: string;
  external?: boolean;
}) {
  const { d } = useApp();
  return (
    <li>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        onClick={() => track("contact_direct", { channel })}
        className="group flex min-h-14 items-center gap-4 rounded-xl border border-rule bg-surface px-4 transition-colors hover:border-accent"
      >
        <span className="text-accent">{icon}</span>
        <span className="flex flex-col">
          <span className="text-sm font-semibold">{label}</span>
          <span dir="ltr" className="text-start font-mono text-xs text-muted">
            {value}
          </span>
        </span>
        {external && <span className="sr-only">({d.a11y.externalLink})</span>}
      </a>
    </li>
  );
}
