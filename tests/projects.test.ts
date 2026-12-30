import { describe, expect, it } from "vitest";
import { getNeighbours, getProject, getProjectsBy, projects } from "@/lib/hq/projects";

describe("project catalogue", () => {
  it("has unique slugs and consecutive numbers", () => {
    expect(new Set(projects.map((project) => project.slug)).size).toBe(projects.length);
    expect(projects.map((project) => project.number)).toEqual(
      projects.map((_, index) => String(index + 1).padStart(3, "0")),
    );
  });

  it("assigns every project to one founder", () => {
    expect(getProjectsBy("adam").map((project) => project.name)).toEqual(["X_APP", "X_AI AGENT", "BREATHE"]);
    expect(getProjectsBy("arsene")).toHaveLength(4);
  });

  it("wraps previous and next around the catalogue", () => {
    expect(getNeighbours("x-app").previous.slug).toBe("mediation");
    expect(getNeighbours("mediation").next.slug).toBe("x-app");
  });

  it("keeps progress within 0–100", () => {
    for (const { progress } of projects) {
      if (progress === null) continue;
      expect(progress).toBeGreaterThanOrEqual(0);
      expect(progress).toBeLessThanOrEqual(100);
    }
  });

  it("returns undefined for unknown slugs", () => {
    expect(getProject("nope")).toBeUndefined();
  });
});
