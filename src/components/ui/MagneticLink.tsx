import { useRef, type AnchorHTMLAttributes, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/src/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

interface MagneticLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  variant?: Variant;
  magnetic?: boolean;
}

const VARIANTS: Record<Variant, string> = {
  primary: "bg-accent text-accent-ink hover:accent-glow",
  secondary: "border border-rule bg-surface text-ink hover:border-accent",
  ghost: "text-ink hover:bg-accent-soft",
};

export function MagneticLink({ children, variant = "primary", magnetic = true, className, ...rest }: MagneticLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  const canMagnet = () =>
    magnetic &&
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function onMove(e: PointerEvent<HTMLAnchorElement>) {
    const el = ref.current;
    if (!el || !canMagnet()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.22;
    const y = (e.clientY - r.top - r.height / 2) * 0.3;
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }

  function onLeave() {
    if (ref.current) ref.current.style.transform = "";
  }

  return (
    <a
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={cn(
        "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-[transform,box-shadow,background-color,border-color] duration-300 ease-[var(--ease-out-expo)] will-change-transform",
        VARIANTS[variant],
        className,
      )}
      {...rest}
    >
      {children}
    </a>
  );
}
