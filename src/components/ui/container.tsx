import * as React from "react";
import { cn } from "@/lib/utils";

interface ContainerProps extends React.ComponentProps<"div"> {
  bleed?: boolean;
}

export function Container({
  bleed = false,
  className,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        bleed ? "w-full px-0" : "container-editorial",
        className,
      )}
      {...props}
    />
  );
}
