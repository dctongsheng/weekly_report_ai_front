import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-none neobrut-border-sm neobrut-shadow-sm px-2.5 py-0.5 text-xs font-bold transition-all focus:outline-none",
  {
    variants: {
      variant: {
        default:
          "border-foreground bg-primary text-primary-foreground hover:bg-primary/90",
        secondary:
          "border-foreground bg-secondary text-secondary-foreground hover:bg-secondary/90",
        destructive:
          "border-foreground bg-red-500 text-white hover:bg-red-600",
        outline: "border-foreground text-foreground bg-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
