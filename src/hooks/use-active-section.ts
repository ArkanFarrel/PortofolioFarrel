"use client";

import * as React from "react";

export function useActiveSection(
  sectionIds: readonly string[],
  enabled = true,
): string | null {
  const [activeId, setActiveId] = React.useState<string | null>(null);
  const key = sectionIds.join(",");

  React.useEffect(() => {
    if (!enabled || typeof window === "undefined") {
      return;
    }

    const ids = key.split(",").filter(Boolean);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleRatios.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(entry.target.id);
          }
        }

        if (visibleRatios.size === 0) {
          if (window.scrollY < 160) {
            setActiveId(null);
          }
          return;
        }

        let bestId: string | null = null;
        let bestRatio = -1;
        for (const id of ids) {
          const ratio = visibleRatios.get(id);
          if (ratio !== undefined && ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestId) {
          setActiveId(bestId);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0, 0.25, 0.5, 0.75],
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
    };
  }, [enabled, key]);

  return enabled ? activeId : null;
}
