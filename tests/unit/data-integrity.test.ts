import { describe, expect, it } from "vitest";
import { getJourneyByKind, journeyEntries } from "@/data/experience";
import { aboutContent, profile } from "@/data/profile";
import {
  getAdjacentProjects,
  getFeaturedProjects,
  getProjectBySlug,
  projects,
} from "@/data/projects";
import { skillCategories } from "@/data/skills";

describe("portfolio content integrity", () => {
  it("defines unique non-empty project slugs and bilingual fields", () => {
    expect(projects).toHaveLength(4);
    const slugs = new Set(projects.map((p) => p.slug));
    expect(slugs.size).toBe(projects.length);

    for (const project of projects) {
      expect(project.slug).toMatch(/^[a-z0-9-]+$/);
      expect(project.summary.en.trim().length).toBeGreaterThan(0);
      expect(project.summary.id.trim().length).toBeGreaterThan(0);
      expect(project.overview.en.trim().length).toBeGreaterThan(0);
      expect(project.overview.id.trim().length).toBeGreaterThan(0);
      expect(project.stack.length).toBeGreaterThan(0);
    }
  });

  it("wraps around cleanly in getAdjacentProjects", () => {
    const first = projects[0];
    const last = projects[projects.length - 1];

    const firstAdj = getAdjacentProjects(first.slug);
    expect(firstAdj?.previous.slug).toBe(last.slug);
    expect(firstAdj?.next.slug).toBe(projects[1].slug);

    const lastAdj = getAdjacentProjects(last.slug);
    expect(lastAdj?.previous.slug).toBe(projects[projects.length - 2].slug);
    expect(lastAdj?.next.slug).toBe(first.slug);

    expect(getAdjacentProjects("unknown-slug")).toBeNull();
    expect(getProjectBySlug("unknown-slug")).toBeUndefined();
    expect(getFeaturedProjects()).toHaveLength(4);
  });

  it("organizes skills into all 6 required categories", () => {
    expect(skillCategories).toHaveLength(6);
    for (const cat of skillCategories) {
      expect(cat.label.en.trim().length).toBeGreaterThan(0);
      expect(cat.label.id.trim().length).toBeGreaterThan(0);
      expect(cat.items.length).toBeGreaterThan(0);
    }
  });

  it("contains bilingual profile, about, and journey entries", () => {
    expect(profile.brand).toBe("FARREL.DEV");
    expect(aboutContent.summary.en.length).toBeGreaterThan(0);
    expect(aboutContent.summary.id.length).toBeGreaterThan(0);
    expect(journeyEntries.length).toBeGreaterThan(0);

    const ids = new Set(journeyEntries.map((entry) => entry.id));
    expect(ids.size).toBe(journeyEntries.length);

    for (const entry of journeyEntries) {
      expect(entry.title.en.trim().length).toBeGreaterThan(0);
      expect(entry.title.id.trim().length).toBeGreaterThan(0);
      expect(entry.description.en.trim().length).toBeGreaterThan(0);
      expect(entry.description.id.trim().length).toBeGreaterThan(0);
    }

    const education = getJourneyByKind("education");
    const experience = getJourneyByKind("experience");
    const certifications = getJourneyByKind("certification");
    expect(education).toHaveLength(4);
    expect(experience).toHaveLength(2);
    expect(certifications).toHaveLength(13);
    expect(education.every((entry) => !entry.placeholder)).toBe(true);
    expect(experience.every((entry) => !entry.placeholder)).toBe(true);
    expect(
      certifications.every(
        (entry) =>
          !entry.placeholder &&
          Boolean(entry.organization) &&
          Boolean(entry.period) &&
          Boolean(entry.url?.startsWith("https://")),
      ),
    ).toBe(true);
  });
});
