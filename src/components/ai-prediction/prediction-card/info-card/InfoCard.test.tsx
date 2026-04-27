/** @vitest-environment jsdom */
import "@testing-library/jest-dom";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProjectInfo } from "./InfoCard";
import { vi } from "vitest";
import { ProjectProposal } from "@/types/prediction";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

function renderWithClient(ui: React.ReactElement) {
  const client = new QueryClient();
  return render(
    <QueryClientProvider client={client}>{ui}</QueryClientProvider>
  );
}

const mutateMock = vi.fn();

vi.mock("sonner", () => ({
  toast: {
    error: vi.fn(),
    success: vi.fn(),
    info: vi.fn(),
  },
}));

vi.mock("@/hooks/useUpdateProjectSummary", () => ({
  useUpdateProjectSummary: () => ({ mutate: mutateMock, isPending: false }),
}));

describe("ProjectInfo", () => {
  const selectedProject: ProjectProposal = {
    id: "proj-1",
    title: "Project A",
    proponent: "Proponent A",
    sector: "Sector A",
    budget: "1000",
    analysisDate: "2024-01-01T00:00:00Z",
    submissionDate: "2024-01-02T00:00:00Z",
    status: "Likely Successful",
    successRate: 0.85,
    confidence: 0.9,
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders project info", () => {
    renderWithClient(<ProjectInfo selectedProject={selectedProject} />);
    expect(screen.getByText(/Project A/)).toBeInTheDocument();
    expect(screen.getByText(/Proponent A/)).toBeInTheDocument();
  });

  it("enters edit mode when edit clicked", async () => {
    const user = userEvent.setup();
    const { container } = renderWithClient(
      <ProjectInfo selectedProject={selectedProject} />
    );

    const editBtn = container.querySelector<HTMLButtonElement>(
      "#pred-edit-summary button"
    )!;
    await user.click(editBtn);

    await waitFor(() => {
      const input = container.querySelector<HTMLInputElement>(
        "#pred-summary-title-input"
      );
      expect(input).not.toBeNull();
      expect(input).toHaveValue("Project A");
    });
  });

  it("cancels edit mode", async () => {
    const user = userEvent.setup();
    const { container } = renderWithClient(
      <ProjectInfo selectedProject={selectedProject} />
    );
    await user.click(container.querySelector("#pred-edit-summary")!);
    await user.click(container.querySelector("#pred-cancel-summary")!);
    expect(
      screen.queryByRole("textbox", { name: /Project Title/i })
    ).not.toBeInTheDocument();
  });
});
