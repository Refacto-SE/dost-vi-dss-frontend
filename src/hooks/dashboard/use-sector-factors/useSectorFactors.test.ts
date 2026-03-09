import { describe, it, expect } from "vitest";
import { computeSectorFactors } from "./useSectorFactors";
import { DashboardData } from "@/types/dashboard";

const sample: DashboardData[] = [
  {
    confidence_score: 0.9,
    evaluated_at: "2026-03-01T00:00:00Z",
    project_id: "p1",
    project_title: "Proj1",
    proponent_name: "Alice",
    section_factors: [{ factor_name: "Cost", score: 80 }],
    sector: "Energy",
    status_label: "Done",
    success_score: 75,
  },
  {
    confidence_score: 0.8,
    evaluated_at: "2026-03-02T00:00:00Z",
    project_id: "p2",
    project_title: "Proj2",
    proponent_name: "Bob",
    section_factors: [{ factor_name: "Cost", score: 60 }],
    sector: "Energy",
    status_label: "Done",
    success_score: 65,
  },
];

describe("computeSectorFactors", () => {
  it("returns empty for no projects", () => {
    expect(computeSectorFactors([], "Energy")).toEqual([]);
  });

  it("averages factor scores across projects", () => {
    const result = computeSectorFactors(sample, "Energy");
    const cost = result.find((f) => f.factor_name === "Cost");
    expect(cost?.score).toBe(70);
  });

  it("handles All Sectors", () => {
    const result = computeSectorFactors(sample, "All Sectors");
    expect(result.length).toBeGreaterThan(0);
  });
});
