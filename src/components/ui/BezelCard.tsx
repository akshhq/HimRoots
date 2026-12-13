import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BezelCardProps {
  children: ReactNode;
  variant?: "neutral" | "gold";
  className?: string;
  innerClassName?: string;
}

/**
 * Machined "Double-Bezel" container: recessed outer translucent shell framing a
 * concentric obsidian core with a subtle top specular hairline.
 */
export function BezelCard({
  children,
  variant = "neutral",
  className,
  innerClassName,
}: BezelCardProps) {
  return (
    <div
      className={cn(
        variant === "gold" ? "bezel-shell-gold" : "bezel-shell",
        className,
        innerClassName
      )}
    >
      {children}
    </div>
  );
}
