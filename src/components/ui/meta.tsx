import * as React from "react";
import { cn } from "@/lib/utils";

type MetaTag = "span" | "p" | "div" | "dt" | "dd" | "h2" | "h3" | "h4";

interface MetaProps extends React.HTMLAttributes<HTMLElement> {
  as?: MetaTag;
  muted?: boolean;
}

export function Meta({
  as = "span",
  muted = true,
  className,
  ...props
}: MetaProps) {
  const Component = as;
  return (
    <Component
      className={cn(
        "text-meta",
        muted ? "text-muted-foreground" : "text-foreground",
        className,
      )}
      {...props}
    />
  );
}
