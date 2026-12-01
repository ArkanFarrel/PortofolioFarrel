import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends React.ComponentProps<"section"> {
  borderTop?: boolean;
  compact?: boolean;
}

export function Section({
  borderTop = true,
  compact = false,
  className,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        compact ? "py-14 md:py-20" : "py-section",
        borderTop && "border-t border-border",
        className,
      )}
      {...props}
    />
  );
}
