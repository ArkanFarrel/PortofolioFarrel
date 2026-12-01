"use client";

import * as React from "react";
import Lenis from "lenis";

const HEADER_OFFSET = -72;

function focusTargetElement(target: HTMLElement): void {
  const hadTabIndex = target.hasAttribute("tabindex");
  if (!hadTabIndex) {
    target.setAttribute("tabindex", "-1");
  }
  target.focus({ preventScroll: true });
  if (!hadTabIndex) {
    target.addEventListener(
      "blur",
      () => {
        target.removeAttribute("tabindex");
      },
      { once: true },
    );
  }
}

export function SmoothScroll() {
  React.useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    let rafId: number | null = null;

    const stopLenis = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
    };

    const startLenis = () => {
      if (mediaQuery.matches || lenis) {
        return;
      }

      lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.2,
      });

      const onFrame = (time: number) => {
        if (!lenis) {
          return;
        }
        lenis.raf(time);
        rafId = window.requestAnimationFrame(onFrame);
      };

      rafId = window.requestAnimationFrame(onFrame);
    };

    const handleMotionPreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        stopLenis();
      } else {
        startLenis();
      }
    };

    const handleAnchorClick = (event: MouseEvent) => {
      if (
        !lenis ||
        mediaQuery.matches ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const targetNode = event.target;
      if (!(targetNode instanceof Element)) {
        return;
      }

      const anchor = targetNode.closest<HTMLAnchorElement>("a[href*='#']");
      if (!anchor) {
        return;
      }

      const href = anchor.getAttribute("href");
      if (!href || href === "#") {
        return;
      }

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname ||
        !url.hash
      ) {
        return;
      }

      const targetId = decodeURIComponent(url.hash.slice(1));
      const destination = document.getElementById(targetId);
      if (!destination) {
        return;
      }

      event.preventDefault();
      window.history.replaceState(null, "", url.hash);

      lenis.scrollTo(destination, {
        offset: targetId === "top" ? 0 : HEADER_OFFSET,
        duration: 1.0,
        onComplete: () => {
          focusTargetElement(destination);
        },
      });
    };

    startLenis();
    mediaQuery.addEventListener("change", handleMotionPreferenceChange);
    document.addEventListener("click", handleAnchorClick);

    return () => {
      mediaQuery.removeEventListener("change", handleMotionPreferenceChange);
      document.removeEventListener("click", handleAnchorClick);
      stopLenis();
    };
  }, []);

  return null;
}
