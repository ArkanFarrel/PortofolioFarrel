import * as React from "react";
import { cn } from "@/lib/utils";

type EditorialGridProps = React.ComponentProps<"div">;

export function EditorialGrid({ className, ...props }: EditorialGridProps) {
  return <div className={cn("editorial-grid", className)} {...props} />;
}
