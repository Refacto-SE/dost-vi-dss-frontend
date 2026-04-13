/** @vitest-environment jsdom */
import React from "react";
import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ProjectDatabasePDF } from "./ProjectDatabasePDF";
const formatBudgetNumberMock = vi.fn();
const formatDateStringMock = vi.fn();
const imageMock = vi.fn();
const footerRenderMock = vi.fn();

vi.mock("@react-pdf/renderer", () => ({
  Document: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="pdf-document">{children}</div>
  ),
  Page: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="pdf-page">{children}</div>
  ),
  View: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  Text: ({
    children,
    render,
  }: {
    children?: React.ReactNode;
    render?: (props: { pageNumber: number; totalPages: number }) => string;
  }) => {
    if (render) {
      const text = render({ pageNumber: 1, totalPages: 3 });
      footerRenderMock(text);
      return <span>{text}</span>;
    }
    return <span>{children}</span>;
  },
  Image: (props: Record<string, unknown>) => {
    imageMock(props);
    return <div data-testid="pdf-image">{String(props.src)}</div>;
  },
}));

vi.mock("@/utils/pdf-export/exportHelper", () => ({
  formatBudgetNumber: (...args: unknown[]) => formatBudgetNumberMock(...args),
  formatDateString: (...args: unknown[]) => formatDateStringMock(...args),
}));

vi.mock("@/assets/images/dost.png", () => ({
  default: "mock-dost-logo.png",
}));

vi.mock("@/components/project-database/export/styles", () => ({
  styles: new Proxy(
    {},
    {
      get: (_target, prop) => String(prop),
    }
  ),
}));

describe("ProjectDatabasePDF", () => {
  const sampleData = [
    {
      project_title: "Solar Dryer",
      company_name: "Ada Company",
      sector: "Energy",
      budget: 120000,
      success_score: 82.345,
      status_label: "Predicted Successful",
      evaluated_at: "2026-04-13T00:00:00.000Z",
      project_status: "GRADUATED",
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    formatBudgetNumberMock.mockReturnValue("120,000.00");
    formatDateStringMock.mockReturnValue("Apr 13, 2026");
  });

  it("renders the pdf header, date range, and project rows", () => {
    render(
      <ProjectDatabasePDF
        data={sampleData}
        dateRangeText="Jan 2026 - Mar 2026"
      />
    );

    expect(screen.getByTestId("pdf-document")).toBeInTheDocument();
    expect(screen.getByText("Evaluated Projects")).toBeInTheDocument();
    expect(
      screen.getByText("Department of Science and Technology – Region VI")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Date Range: Jan 2026 - Mar 2026")
    ).toBeInTheDocument();

    expect(screen.getByText("Solar Dryer")).toBeInTheDocument();
    expect(screen.getByText("Ada Company")).toBeInTheDocument();
    expect(screen.getByText("Energy")).toBeInTheDocument();
    expect(screen.getByText("120,000.00")).toBeInTheDocument();
    expect(screen.getByText("82.34%")).toBeInTheDocument();
    expect(screen.getByText("Predicted Successful")).toBeInTheDocument();
    expect(screen.getByText("GRADUATED")).toBeInTheDocument();
    expect(screen.getByText("Apr 13, 2026")).toBeInTheDocument();

    expect(formatBudgetNumberMock).toHaveBeenCalledWith(120000);
    expect(formatDateStringMock).toHaveBeenCalledWith(
      "2026-04-13T00:00:00.000Z"
    );
    expect(imageMock).toHaveBeenCalledWith(
      expect.objectContaining({
        src: "mock-dost-logo.png",
      })
    );
    expect(footerRenderMock).toHaveBeenCalledWith("Page 1 of 3 - Refacto Team");
  });

  it("hides the date range text when it is not provided", () => {
    render(<ProjectDatabasePDF data={sampleData} />);

    expect(screen.queryByText(/Date Range:/i)).not.toBeInTheDocument();
  });
});
