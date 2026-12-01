import * as React from "react";
import { Reveal } from "@/components/animations/reveal";
import { EditorialGrid } from "@/components/ui/editorial-grid";
import { Meta } from "@/components/ui/meta";

interface ProjectSectionProps {
  id: string;
  label: string;
  children: React.ReactNode;
}

export function ProjectSection({ id, label, children }: ProjectSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="border-t border-border py-12 md:py-16"
    >
      <Reveal>
        <EditorialGrid>
          <div className="col-span-4 lg:col-span-3">
            <Meta as="h2" id={`${id}-heading`} muted={false}>
              {label}
            </Meta>
          </div>
          <div className="col-span-4 space-y-6 md:col-span-8 lg:col-span-8 lg:col-start-5">
            {children}
          </div>
        </EditorialGrid>
      </Reveal>
    </section>
  );
}
