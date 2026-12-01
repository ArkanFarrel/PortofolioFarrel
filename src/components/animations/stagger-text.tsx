"use client";

import * as React from "react";
import { m, useReducedMotion } from "motion/react";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

type HeadingTag = "h1" | "h2" | "h3" | "p";

interface StaggerTextProps {
  text: string;
  as?: HeadingTag;
  stagger?: number;
  delay?: number;
  className?: string;
}

export function StaggerText({
  text,
  as = "h1",
  stagger = 0.06,
  delay = 0,
  className,
}: StaggerTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(" ");
  const Component = as;

  if (prefersReducedMotion) {
    return <Component className={className}>{text}</Component>;
  }

  return (
    <Component aria-label={text} className={className}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-top"
        >
          <m.span
            className="inline-block will-change-transform"
            initial={{ opacity: 1, y: "0.35em" }}
            animate={{ opacity: 1, y: "0em" }}
            transition={{
              duration: 0.65,
              delay: delay + index * stagger,
              ease: EASE_OUT_EXPO,
            }}
          >
            {word}
            {index < words.length - 1 ? "\u00A0" : ""}
          </m.span>
        </span>
      ))}
    </Component>
  );
}
