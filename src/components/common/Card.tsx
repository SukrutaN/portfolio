"use client";

import { Card as ShadcnCard } from "@/components/ui/card";
import { forwardRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const cardVariants = cva(
  "rounded-xl border text-card-foreground transition-all duration-300 hover:shadow-lg",
  {
    variants: {
      variant: {
        default: "bg-card text-card-foreground border-border/50",
        glass: "backdrop-blur-space border-white/10 bg-white/5",
        glow: "bg-card text-card-foreground border-border/50 glow-cyan",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(cardVariants({ variant }), className)}
      {...props}
    />
  )
);

Card.displayName = "Card";

export { Card, cardVariants };