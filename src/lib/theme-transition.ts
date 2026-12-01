let transitionTimer: number | null = null;

export function triggerThemeTransition(): void {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }

  if (
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const root = document.documentElement;
  root.classList.add("theme-transitioning");

  if (transitionTimer !== null) {
    window.clearTimeout(transitionTimer);
  }

  transitionTimer = window.setTimeout(() => {
    root.classList.remove("theme-transitioning");
    transitionTimer = null;
  }, 240);
}
