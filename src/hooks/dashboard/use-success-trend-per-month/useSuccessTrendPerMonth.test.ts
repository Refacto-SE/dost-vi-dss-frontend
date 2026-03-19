import { describe, it, expect } from "vitest";
import { computeSuccessTrendPerMonth } from "./useSuccessTrendPerMonth";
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

describe("computeSuccessTrendPerMonth", () => {
  it("returns empty trend for no projects", () => {
    const { trend } = computeSuccessTrendPerMonth([], "Energy", "auto");
    expect(trend).toEqual([]);
  });

  it("groups daily when span < 1 month", () => {
    const { trend, resolved } = computeSuccessTrendPerMonth(
      sample,
      "Energy",
      "auto"
    );
    expect(resolved).toBe("daily");
    expect(trend.length).toBe(2);
  });

  it("computes delta and direction", () => {
    const { trend } = computeSuccessTrendPerMonth(sample, "Energy", "daily");
    expect(trend[1].delta).toBeLessThan(0);
    expect(trend[1].direction).toBe("down");
  });
});
