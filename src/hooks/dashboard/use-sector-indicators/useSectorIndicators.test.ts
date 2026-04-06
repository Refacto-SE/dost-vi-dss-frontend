import { describe, it, expect } from "vitest";
import { computeSectorIndicators } from "./useSectorIndicators";
import { DashboardData } from "@/types/dashboard";

const sample: DashboardData[] = [
  {
    confidence_score: 0.9,
    evaluated_at: "2026-03-01T00:00:00Z",
    project_id: "p1",
    project_title: "Proj1",
    proponent_name: "Alice",
    section_factors: [],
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
    section_factors: [],
    sector: "Energy",
    status_label: "Done",
    success_score: 65,
  },
];

describe("computeSectorIndicators", () => {
  it("groups projects by sector", () => {
    const result = computeSectorIndicators(sample);
    expect(result[0].sector).toBe("Energy");
    expect(result[0].projects).toBe(2);
  });

  it("computes average success", () => {
    const result = computeSectorIndicators(sample);
    expect(result[0].success).toBe(70);
  });

  it("computes trend as percentage change from last two projects", () => {
    const result = computeSectorIndicators(sample);
    expect(result[0].trend).toBeCloseTo(-13.33, 2);
  });
});
