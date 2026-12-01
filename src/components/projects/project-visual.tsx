import * as React from "react";
import { cn } from "@/lib/utils";

interface ProjectVisualProps {
  slug: string;
  title: string;
  label?: string;
  variant?: "hero" | "card";
  className?: string;
}

function SchematicArtwork({ slug }: { slug: string }) {
  if (slug === "flowerp-ai") {
    return (
      <svg
        viewBox="0 0 800 500"
        role="img"
        aria-label="FlowERP-AI architectural interface schematic"
        className="h-full w-full"
      >
        <rect width="800" height="500" fill="var(--surface)" />
        <g stroke="var(--border)" strokeWidth="1">
          <line x1="0" y1="52" x2="800" y2="52" />
          <line x1="210" y1="52" x2="210" y2="500" />
          <line x1="210" y1="265" x2="800" y2="265" />
          <line x1="510" y1="265" x2="510" y2="500" />
        </g>
        <circle cx="32" cy="26" r="5" fill="var(--border)" />
        <circle cx="50" cy="26" r="5" fill="var(--border)" />
        <circle cx="68" cy="26" r="5" fill="var(--brand)" />
        <text
          x="96"
          y="30"
          fill="var(--muted-foreground)"
          fontFamily="var(--font-mono)"
          fontSize="12"
          letterSpacing="1.2"
        >
          FLOWERP-AI / WORKSPACE.TSX
        </text>
        <rect x="28" y="84" width="144" height="14" rx="2" fill="var(--foreground)" opacity="0.85" />
        <rect x="28" y="114" width="112" height="10" rx="2" fill="var(--border)" />
        <rect x="28" y="138" width="128" height="10" rx="2" fill="var(--border)" />
        <rect x="28" y="162" width="96" height="10" rx="2" fill="var(--brand)" opacity="0.7" />
        <rect x="28" y="186" width="118" height="10" rx="2" fill="var(--border)" />
        <rect x="246" y="88" width="180" height="12" rx="2" fill="var(--muted-foreground)" opacity="0.5" />
        <rect x="246" y="116" width="380" height="24" rx="2" fill="var(--foreground)" opacity="0.9" />
        <rect x="246" y="156" width="510" height="72" rx="3" fill="var(--background)" stroke="var(--border)" />
        <path
          d="M270 206 L330 190 L390 198 L460 176 L535 184 L610 168 L720 174"
          fill="none"
          stroke="var(--brand-strong)"
          strokeWidth="2"
        />
        <circle cx="460" cy="176" r="4" fill="var(--brand-strong)" />
        <circle cx="610" cy="168" r="4" fill="var(--brand-strong)" />
        <rect x="246" y="300" width="228" height="156" rx="3" fill="var(--background)" stroke="var(--border)" />
        <text
          x="266"
          y="330"
          fill="var(--muted-foreground)"
          fontFamily="var(--font-mono)"
          fontSize="11"
          letterSpacing="1"
        >
          MODULE PIPELINE
        </text>
        <rect x="266" y="348" width="140" height="10" rx="2" fill="var(--foreground)" opacity="0.75" />
        <rect x="266" y="372" width="180" height="10" rx="2" fill="var(--border)" />
        <rect x="266" y="396" width="160" height="10" rx="2" fill="var(--border)" />
        <rect x="266" y="420" width="110" height="10" rx="2" fill="var(--brand)" />
        <rect x="546" y="300" width="210" height="156" rx="3" fill="var(--background)" stroke="var(--border)" />
        <text
          x="566"
          y="330"
          fill="var(--muted-foreground)"
          fontFamily="var(--font-mono)"
          fontSize="11"
          letterSpacing="1"
        >
          GEMINI WORKFLOW
        </text>
        <rect x="566" y="352" width="168" height="28" rx="2" fill="var(--surface)" stroke="var(--border)" />
        <rect x="566" y="392" width="168" height="44" rx="2" fill="var(--surface)" stroke="var(--brand)" />
      </svg>
    );
  }

  if (slug === "nexus-ai-labs") {
    return (
      <svg
        viewBox="0 0 800 500"
        role="img"
        aria-label="NEXUS AI LABS interface schematic"
        className="h-full w-full"
      >
        <rect width="800" height="500" fill="var(--surface)" />
        <g stroke="var(--border)" strokeWidth="1">
          <line x1="0" y1="52" x2="800" y2="52" />
          <line x1="400" y1="52" x2="400" y2="500" />
        </g>
        <text
          x="32"
          y="30"
          fill="var(--muted-foreground)"
          fontFamily="var(--font-mono)"
          fontSize="12"
          letterSpacing="1.2"
        >
          NEXUS AI LABS / INFERENCE-BENCH
        </text>
        <rect x="44" y="96" width="312" height="164" rx="3" fill="var(--background)" stroke="var(--border)" />
        <rect x="64" y="122" width="120" height="10" rx="2" fill="var(--brand-strong)" />
        <rect x="64" y="148" width="248" height="10" rx="2" fill="var(--foreground)" opacity="0.8" />
        <rect x="64" y="170" width="220" height="10" rx="2" fill="var(--border)" />
        <rect x="64" y="192" width="196" height="10" rx="2" fill="var(--border)" />
        <rect x="44" y="290" width="312" height="150" rx="3" fill="var(--background)" stroke="var(--border)" />
        <circle cx="110" cy="365" r="34" fill="none" stroke="var(--brand)" strokeWidth="2" />
        <circle cx="200" cy="365" r="34" fill="none" stroke="var(--border)" strokeWidth="1.5" />
        <circle cx="290" cy="365" r="34" fill="none" stroke="var(--foreground)" strokeWidth="1.5" opacity="0.6" />
        <line x1="144" y1="365" x2="166" y2="365" stroke="var(--muted-foreground)" strokeWidth="1.5" />
        <line x1="234" y1="365" x2="256" y2="365" stroke="var(--muted-foreground)" strokeWidth="1.5" />
        <rect x="444" y="96" width="312" height="344" rx="3" fill="var(--background)" stroke="var(--border)" />
        <text
          x="468"
          y="130"
          fill="var(--muted-foreground)"
          fontFamily="var(--font-mono)"
          fontSize="11"
          letterSpacing="1"
        >
          STRUCTURED OUTPUT
        </text>
        <rect x="468" y="152" width="224" height="12" rx="2" fill="var(--foreground)" opacity="0.85" />
        <rect x="468" y="182" width="260" height="10" rx="2" fill="var(--border)" />
        <rect x="468" y="206" width="240" height="10" rx="2" fill="var(--border)" />
        <rect x="468" y="230" width="190" height="10" rx="2" fill="var(--brand)" />
        <rect x="468" y="274" width="264" height="134" rx="2" fill="var(--surface)" stroke="var(--border)" />
      </svg>
    );
  }

  if (slug === "binus-student-marketplace") {
    return (
      <svg
        viewBox="0 0 800 500"
        role="img"
        aria-label="BINUS Student Marketplace interface schematic"
        className="h-full w-full"
      >
        <rect width="800" height="500" fill="var(--surface)" />
        <line x1="0" y1="56" x2="800" y2="56" stroke="var(--border)" strokeWidth="1" />
        <text
          x="32"
          y="33"
          fill="var(--muted-foreground)"
          fontFamily="var(--font-mono)"
          fontSize="12"
          letterSpacing="1.2"
        >
          CAMPUS MARKETPLACE / CATALOG
        </text>
        <rect x="44" y="88" width="712" height="52" rx="3" fill="var(--background)" stroke="var(--border)" />
        <rect x="64" y="108" width="180" height="12" rx="2" fill="var(--foreground)" opacity="0.7" />
        <rect x="628" y="100" width="108" height="28" rx="3" fill="var(--foreground)" opacity="0.85" />
        {[0, 1, 2].map((col) => {
          const x = 44 + col * 246;
          return (
            <g key={col}>
              <rect
                x={x}
                y="170"
                width="220"
                height="280"
                rx="3"
                fill="var(--background)"
                stroke={col === 0 ? "var(--brand)" : "var(--border)"}
              />
              <rect x={x + 16} y="186" width="188" height="136" rx="2" fill="var(--surface)" stroke="var(--border)" />
              <rect x={x + 16} y="342" width="136" height="12" rx="2" fill="var(--foreground)" opacity="0.85" />
              <rect x={x + 16} y="366" width="168" height="10" rx="2" fill="var(--border)" />
              <rect x={x + 16} y="396" width="84" height="12" rx="2" fill="var(--brand-strong)" />
            </g>
          );
        })}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 800 500"
      role="img"
      aria-label="Booking Lapangan Olahraga schedule schematic"
      className="h-full w-full"
    >
      <rect width="800" height="500" fill="var(--surface)" />
      <line x1="0" y1="56" x2="800" y2="56" stroke="var(--border)" strokeWidth="1" />
      <text
        x="32"
        y="33"
        fill="var(--muted-foreground)"
        fontFamily="var(--font-mono)"
        fontSize="12"
        letterSpacing="1.2"
      >
        COURT RESERVATION / SCHEDULE GRID
      </text>
      <rect x="44" y="90" width="712" height="366" rx="3" fill="var(--background)" stroke="var(--border)" />
      {[0, 1, 2, 3].map((row) => {
        const y = 128 + row * 78;
        return (
          <g key={row}>
            <line x1="44" y1={y - 14} x2="756" y2={y - 14} stroke="var(--border)" strokeWidth="1" />
            <rect x="68" y={y + 8} width="96" height="12" rx="2" fill="var(--foreground)" opacity="0.75" />
            {[0, 1, 2, 3].map((slot) => {
              const sx = 204 + slot * 134;
              const booked = (row + slot) % 3 === 0;
              return (
                <rect
                  key={slot}
                  x={sx}
                  y={y}
                  width="116"
                  height="42"
                  rx="3"
                  fill={booked ? "var(--brand)" : "var(--surface)"}
                  opacity={booked ? 0.35 : 1}
                  stroke={booked ? "var(--brand-strong)" : "var(--border)"}
                />
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

export function ProjectVisual({
  slug,
  title,
  label,
  variant = "card",
  className,
}: ProjectVisualProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-sm border border-border bg-surface",
        variant === "hero" ? "aspect-[16/9]" : "aspect-[16/10]",
        className,
      )}
    >
      <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/project:scale-[1.02] motion-reduce:group-hover/project:scale-100">
        <SchematicArtwork slug={slug} />
      </div>
      {label ? (
        <div className="pointer-events-none absolute right-3 bottom-3 rounded-sm border border-border bg-background/90 px-2.5 py-1 text-meta text-muted-foreground">
          {label}
        </div>
      ) : null}
      <span className="sr-only">{title}</span>
    </div>
  );
}
