import { describe, expect, it } from "vitest";
import { isLocale, localizePath } from "@/i18n/config";
import { en } from "@/i18n/dictionaries/en";
import { id } from "@/i18n/dictionaries/id";

function collectLeafPaths(obj: Record<string, unknown>, prefix = ""): string[] {
  const paths: string[] = [];
  for (const [key, value] of Object.entries(obj)) {
    const next = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") {
      expect(value.trim().length, `Empty string at ${next}`).toBeGreaterThan(0);
      paths.push(next);
    } else if (value && typeof value === "object") {
      paths.push(...collectLeafPaths(value as Record<string, unknown>, next));
    }
  }
  return paths.sort();
}

describe("i18n helpers and dictionaries", () => {
  it("validates supported locales strictly", () => {
    expect(isLocale("en")).toBe(true);
    expect(isLocale("id")).toBe(true);
    expect(isLocale("fr")).toBe(false);
    expect(isLocale("")).toBe(false);
  });

  it("localizes paths and preserves hash fragments", () => {
    expect(localizePath("/en", "id")).toBe("/id");
    expect(localizePath("/en/projects/flowerp-ai", "id")).toBe(
      "/id/projects/flowerp-ai",
    );
    expect(localizePath("/projects/flowerp-ai", "en")).toBe(
      "/en/projects/flowerp-ai",
    );
    expect(localizePath("/en", "id", "#projects")).toBe("/id#projects");
    expect(localizePath("/en", "id", "contact")).toBe("/id#contact");
  });

  it("maintains exact key parity and non-empty strings between en and id", () => {
    const enKeys = collectLeafPaths(en as unknown as Record<string, unknown>);
    const idKeys = collectLeafPaths(id as unknown as Record<string, unknown>);
    expect(idKeys).toEqual(enKeys);
  });
});
