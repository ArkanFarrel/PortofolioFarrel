import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-md border font-mono text-[13px] font-medium uppercase leading-none tracking-[0.08em] px-2.5 py-1.5 transition-colors duration-150",
  {
    variants: {
      variant: {
        outline: "border-border bg-transparent text-foreground",
        surface: "border-border bg-surface text-foreground",
        muted: "border-border bg-transparent text-muted-foreground",
      },
    },
    defaultVariants: {
      variant: "outline",
    },
  },
);

export interface BadgeProps
  extends React.ComponentProps<"span">,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant, className }))}
      {...props}
    />
  );
}

export const TechLabel = Badge;
export { badgeVariants };
