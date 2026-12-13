import { useApp } from "@/lib/app-context";

const STACK_ITEMS = [
  "Laravel",
  "Go",
  "React",
  "TypeScript",
  "PostgreSQL",
  "MySQL",
  "Redis",
  "Docker",
  "Linux",
  "Firebase",
  "MQTT",
  "WebSockets",
  "Gemini AI",
];

const INTEGRATION_ITEMS = [
  "ZATCA",
  "EdfaPay",
  "Stripe",
  "Paymob",
  "Fawry",
  "HyperPay",
  "Moyasar",
  "Tap Payments",
  "PayPal",
  "Apple Pay",
  "Google Pay",
  "Telr",
];

function MarqueeRow({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  // Duplicated once so translating by -50% loops seamlessly
  const loop = [...items, ...items];

  return (
    <div dir="ltr" className="group relative flex overflow-hidden">
      <div
        className={`flex shrink-0 items-center gap-3 py-1.5 pe-3 ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        } group-hover:[animation-play-state:paused]`}
      >
        {loop.map((name, idx) => (
          <span
            key={`${name}-${idx}`}
            aria-hidden={idx >= items.length}
            className="whitespace-nowrap rounded-full border border-border bg-card/80 px-4 py-2 font-mono text-xs font-semibold text-foreground sm:text-sm"
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}

export function StackMarquee() {
  const { lang } = useApp();
  const isAr = lang === "ar";

  return (
    <section
      aria-label={isAr ? "التقنيات والتكاملات" : "Stack and integrations"}
      className="border-y border-border bg-background py-6 sm:py-8"
    >
      <p className="mx-auto mb-4 max-w-6xl px-4 text-xs font-bold tracking-wide text-emerald-600 dark:text-emerald-400 sm:px-6 sm:text-sm">
        {isAr ? "التقنيات وبوابات الدفع اللي اشتغلت عليها" : "Technologies & integrations I work with"}
      </p>
      <div className="space-y-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <MarqueeRow items={STACK_ITEMS} />
        <MarqueeRow items={INTEGRATION_ITEMS} reverse />
      </div>
    </section>
  );
}