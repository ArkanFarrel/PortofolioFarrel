import * as React from "react";
import { cn } from "@/lib/utils";
import { Meta } from "@/components/ui/meta";

interface PlaceholderProps extends React.ComponentProps<"div"> {
  label?: string;
  title?: string;
  description?: string;
}

export function Placeholder({
  label = "Content pending",
  title,
  description,
  className,
  children,
  ...props
}: PlaceholderProps) {
  return (
    <div
      data-placeholder="true"
      className={cn(
        "rounded-sm border border-dashed border-border bg-surface/60 p-6",
        className,
      )}
      {...props}
    >
      <Meta as="p">{label}</Meta>
      {title ? (
        <p className="mt-2 font-sans text-base font-medium text-foreground">
          {title}
        </p>
      ) : null}
      {description ? (
        <p className="mt-1.5 prose-editorial text-body text-muted-foreground">
          {description}
        </p>
      ) : null}
      {children ? <div className="mt-4">{children}</div> : null}
    </div>
  );
}
