/**
 * Site integrity regression tests.
 *
 * This site was rebuilt to remove fabricated "proven cure" content. These tests
 * exist so that content can never drift back — they fail the build if false-hope
 * language, unsourced claims, or discontinued programs presented as active
 * reappear anywhere in the site's content modules.
 */
import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { therapeuticPrograms, resources, sources } from "../content";
import { findings } from "../findings";
import { trials, stoppedPrograms } from "../trials";

const APP_DIR = join(process.cwd(), "app");

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    if (entry === "node_modules" || entry === ".next") continue;
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else if (/\.(js|jsx)$/.test(entry) && !p.includes("__tests__")) out.push(p);
  }
  return out;
}

const allSource = walk(APP_DIR)
  .map((f) => readFileSync(f, "utf8"))
  .join("\n")
  .toLowerCase();

// Phrases that must never appear in site content. These are the exact failure
// modes that were removed in the original rebuild.
const BANNED = [
  "mathematically proven",
  "proven cure",
  "guaranteed cure",
  "will be cured",
  "cure is here",
  "miracle cure",
  "99.9% blocked",
  "p(favorable outcome)",
];

describe("no false-hope language", () => {
  it("never uses banned certainty phrases anywhere in the app", () => {
    for (const phrase of BANNED) {
      expect(allSource, `banned phrase present: "${phrase}"`).not.toContain(phrase);
    }
  });

  it("never states that a disease-modifying therapy is approved", () => {
    // "no approved" / "not approved" are fine; a bare claim of approval is not.
    expect(allSource).not.toContain("amt-130 is approved");
    expect(allSource).not.toContain("approved to slow hd");
    expect(allSource).not.toContain("cure for huntington's is available");
  });
});

describe("claims carry sources", () => {
  it("every therapy program has a sponsor and a status label", () => {
    for (const p of therapeuticPrograms) {
      expect(p.sponsor, `${p.name} missing sponsor`).toBeTruthy();
      expect(p.statusLabel, `${p.name} missing status`).toBeTruthy();
    }
  });

  it("every science source and resource has a resolvable URL", () => {
    for (const s of [...sources, ...resources]) {
      expect(() => new URL(s.url)).not.toThrow();
    }
  });

  it("every finding has at least one primary source", () => {
    for (const f of findings) {
      expect(f.sources.length, `${f.slug} has no sources`).toBeGreaterThan(0);
    }
  });
});

describe("trial data safety", () => {
  it("does not offer a discontinued program as a study option", () => {
    const stoppedNames = stoppedPrograms.map((s) => s.name.toLowerCase());
    for (const t of trials) {
      for (const stopped of stoppedNames) {
        // A stopped program's distinctive code must not be the name of an
        // offered trial (e.g. "tominersen", "rg6496").
        const code = stopped.match(/\(([^)]+)\)/)?.[1] || stopped;
        expect(
          t.name.toLowerCase().includes(code.toLowerCase()),
          `${t.name} appears to be a discontinued program`,
        ).toBe(false);
      }
    }
  });

  it("flags at least the known July 2026 discontinuations", () => {
    const blob = JSON.stringify(stoppedPrograms).toLowerCase();
    expect(blob).toContain("tominersen");
    expect(blob).toContain("point-hd");
  });

  it("every trial links to an authoritative source and states who it is for", () => {
    for (const t of trials) {
      expect(() => new URL(t.url)).not.toThrow();
      expect(t.eligibility, `${t.name} missing eligibility`).toBeTruthy();
      expect(t.situations.length, `${t.name} has no audience`).toBeGreaterThan(0);
    }
  });

  it("keeps studies open to untested at-risk people, since most drug trials are not", () => {
    const openToUntested = trials.filter((t) => t.situations.includes("atrisk"));
    expect(openToUntested.length).toBeGreaterThan(0);
  });

  it("keeps at least one study accessible to minors", () => {
    expect(trials.some((t) => t.includesMinors)).toBe(true);
  });
});

describe("required disclaimers", () => {
  it("states plainly that there is no cure", () => {
    expect(allSource).toContain("no cure");
  });

  it("carries a not-medical-advice disclaimer", () => {
    expect(allSource).toContain("not medical advice");
  });

  it("discloses AI assistance where research is published", () => {
    expect(allSource).toContain("ai-assisted");
  });
});
