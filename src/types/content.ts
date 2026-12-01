import type { Locale } from "@/i18n/config";

export type Localized<T> = Record<Locale, T>;

export type AvailabilityStatus = "available" | "limited" | "unavailable";

export interface Profile {
  name: string;
  brand: "FARREL.DEV";
  role: Localized<string>;
  headline: "SOFTWARE DEVELOPER" | "FULL-STACK DEVELOPER";
  intro: Localized<string>;
  location: Localized<string> | null;
  availability: {
    status: AvailabilityStatus;
    label: Localized<string>;
  };
  links: {
    email?: string;
    github?: string;
    linkedin?: string;
    resume?: string;
  };
  placeholder: boolean;
}

export interface ImageAsset {
  src: string;
  alt: Localized<string>;
  width: number;
  height: number;
}

export interface DiagramNode {
  id: string;
  label: string;
  sublabel?: string;
  x: number;
  y: number;
}

export interface DiagramEdge {
  from: string;
  to: string;
  label?: string;
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectProcessStep {
  title: string;
  description: string;
}

export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface Project {
  slug: string;
  name: string;
  year: string | null;
  role: Localized<string> | null;
  featured: boolean;
  summary: Localized<string>;
  overview: Localized<string>;
  objectives: Localized<string[]>;
  problem: Localized<string>;
  solution: Localized<string>;
  features: Localized<ProjectFeature[]>;
  stack: string[];
  architecture: {
    summary: Localized<string>;
    nodes?: DiagramNode[];
    edges?: DiagramEdge[];
  } | null;
  process: Localized<ProjectProcessStep[]>;
  challenges: Localized<ProjectChallenge[]>;
  lessons: Localized<string[]>;
  cover: ImageAsset | null;
  screenshots: ImageAsset[];
  links: {
    github?: string;
    demo?: string;
  };
  placeholder: boolean;
}

export interface SkillItem {
  id: string;
  name: string;
}

export interface SkillCategory {
  id: string;
  label: Localized<string>;
  description: Localized<string>;
  items: SkillItem[];
}

export type JourneyKind =
  | "education"
  | "experience"
  | "certification"
  | "achievement"
  | "milestone";

export interface JourneyEntry {
  id: string;
  kind: JourneyKind;
  title: Localized<string>;
  organization: string | null;
  period: string | null;
  description: Localized<string>;
  url?: string;
  placeholder?: boolean;
}
