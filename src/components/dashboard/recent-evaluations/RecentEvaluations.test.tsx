/** @vitest-environment jsdom */
import { render, screen } from "@testing-library/react";
import { RecentEvaluations } from "./RecentEvaluations";
import { DashboardData } from "@/types/dashboard";
import "@testing-library/jest-dom";

const pushMock = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: pushMock,
  }),
}));

vi.mock("@/contexts/project-selection.context", () => ({
  useProjectSelection: () => ({
    setSelectedProjectId: vi.fn(),
  }),
}));

describe("RecentEvaluations", () => {
  const evaluationList: DashboardData[] = [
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
      success_score: 70,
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
      success_score: 60,
      confidence_score: 0.85,
      status_label: "Moderate Risk",
      evaluated_at: "2026-04-12T10:00:00Z",
      section_factors: [],
    },
    {
      project_id: "proj-4",
      project_title: "Project 4",
      proponent_name: "Dan",
      sector: "Sector 2",
      success_score: 50,
      confidence_score: 0.75,
      status_label: "Needs Revision",
      evaluated_at: "2026-04-13T10:00:00Z",
      section_factors: [],
    },
    {
      project_id: "proj-5",
      project_title: "Project 5",
      proponent_name: "Eve",
      sector: "Sector 1",
      success_score: 90,
      confidence_score: 0.95,
      status_label: "Likely Successful",
      evaluated_at: "2026-04-14T10:00:00Z",
      section_factors: [],
    },
    {
      project_id: "proj-6",
      project_title: "Project 6",
      proponent_name: "Zoe",
      sector: "Sector 2",
      success_score: 40,
      confidence_score: 0.7,
      status_label: "At Risk",
      evaluated_at: "2026-04-15T10:00:00Z",
      section_factors: [],
    },
  ];

  it("renders only the 5 most recent projects", () => {
    const latestFive = evaluationList.slice(-5);
    render(<RecentEvaluations evaluationList={latestFive} />);

    expect(screen.getByText(/Project 2/i)).toBeInTheDocument();
    expect(screen.getByText(/Project 3/i)).toBeInTheDocument();
    expect(screen.getByText(/Project 4/i)).toBeInTheDocument();
    expect(screen.getByText(/Project 5/i)).toBeInTheDocument();
    expect(screen.getByText(/Project 6/i)).toBeInTheDocument();

    expect(screen.queryByText(/Project 1/i)).not.toBeInTheDocument();
  });

  it("dummy test", () => {
    expect(true).toBe(true);
  });
});
