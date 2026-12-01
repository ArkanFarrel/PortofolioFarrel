import * as React from "react";
import { PageTransition } from "@/components/animations/page-transition";

export default function LocaleTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PageTransition>{children}</PageTransition>;
}
