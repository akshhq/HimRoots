import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium transition-[color,background-color,border-color,box-shadow,transform,opacity] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] cursor-pointer select-none",
  {
    variants: {
      variant: {
        default: "bg-[var(--color-primary)] text-[var(--color-primary-foreground)] hover:bg-[var(--color-primary-light)] hover:shadow-[0_14px_34px_-12px_rgba(223,183,108,0.28)] hover:-translate-y-0.5",
        destructive: "bg-red-600 text-white hover:bg-red-500 hover:shadow-[0_14px_34px_-12px_rgba(220,38,38,0.3)] hover:-translate-y-0.5",
        outline: "border border-white/15 bg-white/[0.03] text-[var(--color-primary)] hover:bg-white/[0.07] hover:border-[var(--color-primary)]/60 hover:-translate-y-0.5",
        secondary: "bg-white/[0.04] text-[var(--color-secondary-foreground)] border border-white/10 hover:bg-white/[0.08] hover:border-[var(--color-border-gold)] hover:-translate-y-0.5",
        ghost: "hover:bg-white/[0.06] hover:text-[var(--color-primary)]",
        link: "text-[var(--color-primary)] underline-offset-4 hover:underline hover:text-[var(--color-primary-light)]",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-9 rounded-full px-4",
        lg: "h-12 rounded-full px-8 text-base",
        icon: "h-10 w-10 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button };
