import { useRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";

interface MagneticCommon {
  children: ReactNode;
  strength?: number;
  className?: string;
}

type MagneticButtonProps = MagneticCommon & ButtonHTMLAttributes<HTMLButtonElement>;
type MagneticLinkProps = MagneticCommon & AnchorHTMLAttributes<HTMLAnchorElement>;

function useMagnetic(strength = 0.22) {
  const ref = useRef<HTMLElement>(null);

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(hover: none)").matches) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const onPointerLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate3d(0, 0, 0)";
  };

  return { ref, onPointerMove, onPointerLeave };
}

export function MagneticMetalButton({
  children,
  strength = 0.2,
  className = "",
  ...rest
}: MagneticButtonProps) {
  const { ref, onPointerMove, onPointerLeave } = useMagnetic(strength);
  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      data-metal=""
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={`inline-flex items-center justify-center gap-2 rounded-[var(--radius-button)] px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 active:scale-[0.97] ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export function MagneticMetalLink({
  children,
  strength = 0.2,
  className = "",
  ...rest
}: MagneticLinkProps) {
  const { ref, onPointerMove, onPointerLeave } = useMagnetic(strength);
  return (
    <a
      ref={ref as React.RefObject<HTMLAnchorElement>}
      data-metal=""
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={`inline-flex items-center justify-center gap-2 rounded-[var(--radius-button)] px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 active:scale-[0.97] ${className}`}
      {...rest}
    >
      {children}
    </a>
  );
}
