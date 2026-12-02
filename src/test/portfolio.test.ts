import { describe, expect, it } from "vitest";
import { TRAILER_SAMPLES } from "@/lib/portfolio";

describe("book trailer showcase", () => {
  it("shows all five uploaded trailers, each in its own player", () => {
    expect(TRAILER_SAMPLES).toHaveLength(5);
    expect(new Set(TRAILER_SAMPLES.map((t) => t.src)).size).toBe(5);
  });
});

import { CONCEPT_SAMPLES, MOCKUP_SAMPLES, PORTFOLIO } from "@/lib/portfolio";

describe("concept samples", () => {
  it("keeps existing items and adds at least four per new category, all labelled concept", () => {
    expect(MOCKUP_SAMPLES).toHaveLength(5);
    expect(PORTFOLIO).toHaveLength(7);
    for (const c of ["3D Book Mockups", "Social Media Graphics", "Author Websites", "Goodreads Promotion", "Book Challenge Designs", "Book Trailers"]) {
      expect(CONCEPT_SAMPLES.filter((p) => p.category === c).length).toBeGreaterThanOrEqual(4);
    }
    expect(CONCEPT_SAMPLES.every((p) => p.kind === "concept")).toBe(true);
  });
});
