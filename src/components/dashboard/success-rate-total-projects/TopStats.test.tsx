/** @vitest-environment jsdom */
import { render, screen } from "@testing-library/react";
import { TopStats } from "./TopStats";
import "@testing-library/jest-dom";
import { DashboardData } from "@/types/dashboard";

describe("TopStats", () => {
  const projectData: DashboardData[] = [
    {
      project_id: "proj-1",
      project_title: "Project 1",
      proponent_name: "Alice",
      sector: "Sector 1",
      success_score: 80,
      confidence_score: 0.9,
      status_label: "Likely Successful",
      evaluated_at: "2026-04-10T10:00:00Z",
      section_factors: [],
    },
    {
      project_id: "proj-2",
      project_title: "Project 2",
      proponent_name: "Bob",
      sector: "Sector 1",
      success_score: 60,
      confidence_score: 0.8,
      status_label: "At Risk",
      evaluated_at: "2026-04-11T10:00:00Z",
      section_factors: [],
    },
    {
      project_id: "proj-3",
      project_title: "Project 3",
      proponent_name: "Carol",
      sector: "Sector 2",
      success_score: 70,
      confidence_score: 0.85,
      status_label: "Likely Successful",
      evaluated_at: "2026-04-12T10:00:00Z",
      section_factors: [],
    },
  ];

  it("computes average success rate and total projects for All Sectors", () => {
    render(
      <TopStats
        selectedSector="All Sectors"
        activeSectorInfo={null}
        projectData={projectData}
        sector={[]}
      />
    );

    expect(screen.getByText(/Success Rate/i)).toBeInTheDocument();
    expect(screen.getByText(/Total Projects/i)).toBeInTheDocument();

    expect(screen.getAllByText("70.00%")[0]).toBeInTheDocument();

    expect(screen.getAllByText("3")[0]).toBeInTheDocument();
  });

  it("computes average success rate and total projects for a specific sector", () => {
    render(
      <TopStats
        selectedSector="Sector 1"
        activeSectorInfo={null}
        projectData={projectData}
        sector={[]}
      />
    );

    expect(screen.getAllByText("70.00%")[0]).toBeInTheDocument();
    expect(screen.getAllByText("2")[0]).toBeInTheDocument();
  });
});
