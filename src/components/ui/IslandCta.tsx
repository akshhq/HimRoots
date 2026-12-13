import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "@phosphor-icons/react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface IslandCtaProps {
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  label: string;
  variant?: "primary" | "secondary";
  className?: string;
}

/**
 * Pill CTA with nested circular arrow badge and Framer Motion magnetic micro-physics
 * driven strictly outside React state via useMotionValue + useSpring.
 */
export function IslandCta({
  to,
  href,
  onClick,
  type = "button",
  disabled,
  label,
  variant = "primary",
  className,
}: IslandCtaProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 180, damping: 18 });
  const springY = useSpring(rawY, { stiffness: 180, damping: 18 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
    rawX.set(offsetX);
    rawY.set(offsetY);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const baseStyles = cn(
    "group inline-flex items-center justify-between gap-3.5 rounded-full pl-6 pr-2 py-2 text-xs font-bold uppercase tracking-[0.14em] transition-[background-color,box-shadow,transform,opacity] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b]",
    variant === "primary"
      ? "bg-gold-gradient text-black"
      : "bg-white/[0.04] ring-1 ring-white/15 hover:ring-[var(--color-primary)]/60 hover:bg-white/[0.08] text-[#f6f1ea]",
    disabled && "opacity-50 pointer-events-none",
    className
  );

  const iconBubbleStyles = cn(
    "w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-[1px] group-hover:scale-105",
    variant === "primary" ? "bg-black/15 text-black" : "bg-white/10 text-[var(--color-primary)]"
  );

  const innerContent = (
    <>
      <span>{label}</span>
      <span className={iconBubbleStyles} aria-hidden="true">
        <ArrowUpRight className="w-4 h-4" weight="light" />
      </span>
    </>
  );

  const wrappedControl = to ? (
    <Link to={to} className={baseStyles}>
      {innerContent}
    </Link>
  ) : href ? (
    <a href={href} className={baseStyles}>
      {innerContent}
    </a>
  ) : (
    <button type={type} onClick={onClick} disabled={disabled} className={baseStyles}>
      {innerContent}
    </button>
  );

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn("inline-flex", className?.includes("w-full") && "w-full")}
    >
      {wrappedControl}
    </motion.div>
  );
}
