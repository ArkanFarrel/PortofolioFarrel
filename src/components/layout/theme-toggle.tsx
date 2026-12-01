"use client";

import * as React from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { triggerThemeTransition } from "@/lib/theme-transition";
import { cn } from "@/lib/utils";

const MODES = ["light", "dark", "system"] as const;
type ThemeMode = (typeof MODES)[number];

const emptySubscribe = () => () => {};

function useHydrated(): boolean {
  return React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

export interface ThemeToggleLabels {
  label: string;
  light: string;
  dark: string;
  system: string;
  switchAriaLabel: string;
}

interface ThemeToggleProps {
  labels?: ThemeToggleLabels;
  compact?: boolean;
  className?: string;
}

const DEFAULT_LABELS: ThemeToggleLabels = {
  label: "Theme",
  light: "Light",
  dark: "Dark",
  system: "System",
  switchAriaLabel: "Change color theme. Current mode:",
};

export function ThemeToggle({
  labels = DEFAULT_LABELS,
  compact = false,
  className,
}: ThemeToggleProps) {
  const { theme, setTheme } = useTheme();
  const hydrated = useHydrated();

  const current: ThemeMode =
    hydrated && (theme === "light" || theme === "dark" || theme === "system")
      ? theme
      : "system";

  const nextMode: ThemeMode =
    MODES[(MODES.indexOf(current) + 1) % MODES.length];

  const Icon =
    current === "light" ? Sun : current === "dark" ? Moon : Monitor;

  const currentLabel = hydrated ? labels[current] : labels.label;

  const handleToggle = () => {
    triggerThemeTransition();
    setTheme(nextMode);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={`${labels.switchAriaLabel} ${currentLabel}`}
      title={`${labels.label}: ${currentLabel}`}
      className={cn(
        "inline-flex h-10 items-center justify-center gap-2 rounded-md border border-border bg-surface text-foreground transition-[color,background-color,border-color,transform] duration-150 hover:border-foreground/50 active:scale-[0.97] motion-reduce:active:scale-100",
        compact ? "w-10 px-0" : "px-3 text-meta",
        className,
      )}
    >
      <Icon className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
      {compact ? (
        <span className="sr-only">{currentLabel}</span>
      ) : (
        <span>{currentLabel}</span>
      )}
    </button>
  );
}
