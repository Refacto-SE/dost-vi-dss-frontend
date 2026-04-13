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
    section_factors: [{ factor_name: "Cost", success_label: "High" }],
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
    section_factors: [{ factor_name: "Cost", success_label: "Medium" }],
    sector: "Energy",
    status_label: "Done",
    success_score: 65,
  },
];

describe("computeSectorFactors", () => {
  it("returns empty for no projects", () => {
    expect(computeSectorFactors([], "Energy")).toEqual([]);
  });

  it("returns weighted analytics and dominant label", () => {
    const result = computeSectorFactors(sample, "Energy");
    const cost = result.find((f) => f.factor_name === "Cost");
    expect(cost?.dominant_label).toBe("High");
    expect(cost?.weighted_index).toBe(2.5);
    expect(cost?.high_count).toBe(1);
    expect(cost?.medium_count).toBe(1);
    expect(cost?.low_count).toBe(0);
    expect(cost?.total_count).toBe(2);
    expect(cost?.high_pct).toBe(50);
    expect(cost?.medium_pct).toBe(50);
    expect(cost?.low_pct).toBe(0);
  });

  it("handles All Sectors", () => {
    const result = computeSectorFactors(sample, "All Sectors");
    expect(result.length).toBeGreaterThan(0);
  });

  it("computes counts, percentages, and index correctly across multiple factors", () => {
    const data: DashboardData[] = [
      {
        confidence_score: 0.9,
        evaluated_at: "2026-03-01T00:00:00Z",
        project_id: "a1",
        project_title: "A1",
        proponent_name: "Alpha",
        section_factors: [
          { factor_name: "Technical Viability", success_label: "High" },
          { factor_name: "Financial Viability", success_label: "Low" },
        ],
        sector: "Energy",
        status_label: "Done",
        success_score: 80,
      },
      {
        confidence_score: 0.8,
        evaluated_at: "2026-03-02T00:00:00Z",
        project_id: "a2",
        project_title: "A2",
        proponent_name: "Beta",
        section_factors: [
          { factor_name: "Technical Viability", success_label: "Medium" },
          { factor_name: "Financial Viability", success_label: "Low" },
        ],
        sector: "Energy",
        status_label: "Done",
        success_score: 70,
      },
      {
        confidence_score: 0.85,
        evaluated_at: "2026-03-03T00:00:00Z",
        project_id: "a3",
        project_title: "A3",
        proponent_name: "Gamma",
        section_factors: [
          { factor_name: "Technical Viability", success_label: "High" },
          { factor_name: "Financial Viability", success_label: "Medium" },
        ],
        sector: "Energy",
        status_label: "Done",
        success_score: 75,
      },
    ];

    const result = computeSectorFactors(data, "Energy");

    const technical = result.find(
      (f) => f.factor_name === "Technical Viability"
    );
    const financial = result.find(
      (f) => f.factor_name === "Financial Viability"
    );

    expect(technical).toBeDefined();
    expect(financial).toBeDefined();

    expect(technical?.high_count).toBe(2);
    expect(technical?.medium_count).toBe(1);
    expect(technical?.low_count).toBe(0);
    expect(technical?.total_count).toBe(3);
    expect(technical?.high_pct).toBeCloseTo(66.6667, 3);
    expect(technical?.medium_pct).toBeCloseTo(33.3333, 3);
    expect(technical?.low_pct).toBe(0);
    expect(technical?.weighted_index).toBeCloseTo(2.6667, 3);
    expect(technical?.dominant_label).toBe("High");

    expect(financial?.high_count).toBe(0);
    expect(financial?.medium_count).toBe(1);
    expect(financial?.low_count).toBe(2);
    expect(financial?.total_count).toBe(3);
    expect(financial?.high_pct).toBe(0);
    expect(financial?.medium_pct).toBeCloseTo(33.3333, 3);
    expect(financial?.low_pct).toBeCloseTo(66.6667, 3);
    expect(financial?.weighted_index).toBeCloseTo(1.3333, 3);
    expect(financial?.dominant_label).toBe("Low");

    expect(result[0]?.factor_name).toBe("Technical Viability");
    expect(result[1]?.factor_name).toBe("Financial Viability");
  });

  it("breaks dominant label ties by priority High > Medium > Low", () => {
    const tieData: DashboardData[] = [
      {
        confidence_score: 0.9,
        evaluated_at: "2026-03-01T00:00:00Z",
        project_id: "t1",
        project_title: "T1",
        proponent_name: "Alpha",
        section_factors: [{ factor_name: "Market", success_label: "High" }],
        sector: "Energy",
        status_label: "Done",
        success_score: 80,
      },
      {
        confidence_score: 0.8,
        evaluated_at: "2026-03-02T00:00:00Z",
        project_id: "t2",
        project_title: "T2",
        proponent_name: "Beta",
        section_factors: [{ factor_name: "Market", success_label: "Medium" }],
        sector: "Energy",
        status_label: "Done",
        success_score: 70,
      },
    ];

    const result = computeSectorFactors(tieData, "Energy");
    expect(result[0]?.dominant_label).toBe("High");
  });
});
