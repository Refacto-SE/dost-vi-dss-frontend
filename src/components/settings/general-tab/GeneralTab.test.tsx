/** @vitest-environment jsdom */
import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import { Tabs } from "@/components/ui/tabs";
import { GeneralTab } from "./GeneralTab";
import { vi } from "vitest";

vi.mock("sonner", () => ({
  toast: { error: vi.fn() },
}));
import { toast } from "sonner";
import userEvent from "@testing-library/user-event";

describe("GeneralTab", () => {
  const baseThresholds = {
    likelySuccessfulMin: 80,
    moderateRiskMin: 50,
    atRiskMin: 20,
  };
  const handleSaveThresholds = vi.fn();

  function renderWithTabs(
    props?: Partial<React.ComponentProps<typeof GeneralTab>>
  ) {
    return render(
      <Tabs defaultValue="general">
        <GeneralTab
          isAdmin={true}
          handleSaveThresholds={handleSaveThresholds}
          isSavingThresholds={false}
          thresholdSettings={baseThresholds}
          {...props}
        />
      </Tabs>
    );
  }

  beforeAll(() => {
    Object.defineProperty(HTMLElement.prototype, "hasPointerCapture", {
      configurable: true,
      value: () => false,
    });
    Object.defineProperty(HTMLElement.prototype, "setPointerCapture", {
      configurable: true,
      value: () => {},
    });
    Object.defineProperty(HTMLElement.prototype, "releasePointerCapture", {
      configurable: true,
      value: () => {},
    });
  });

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders for admin with header and edit button", () => {
    renderWithTabs();
    expect(
      screen.getByText(/Success Rate Classification/i)
    ).toBeInTheDocument();
    expect(
      screen.getByLabelText("Edit threshold settings")
    ).toBeInTheDocument();
  });

  it("starts editing when clicking edit", () => {
    renderWithTabs();
    fireEvent.click(screen.getByLabelText("Edit threshold settings"));
    expect(screen.getByText(/Save Threshold Settings/i)).toBeVisible();
  });

  it("cancels editing when clicking cancel", () => {
    renderWithTabs();
    fireEvent.click(screen.getByLabelText("Edit threshold settings"));
    fireEvent.click(screen.getByText(/Cancel/i));
    expect(
      screen.getByText(/Save Threshold Settings/i).closest("div")
    ).toHaveAttribute("aria-hidden", "true");
  });

  it("does not save if no changes are made", () => {
    renderWithTabs();
    fireEvent.click(screen.getByLabelText("Edit threshold settings"));

    fireEvent.click(screen.getByText(/Save Threshold Settings/i));

    expect(handleSaveThresholds).not.toHaveBeenCalled();
    expect(toast.error).not.toHaveBeenCalled();
  });

  it("calls handleSaveThresholds with updated thresholds when edited", async () => {
    const user = userEvent.setup();
    renderWithTabs();
    await user.click(screen.getByLabelText("Edit threshold settings"));
    const slider = screen.getAllByRole("slider")[0];
    await user.type(slider, "{arrowright}{arrowright}{arrowright}");
    await user.click(screen.getByText(/Save Threshold Settings/i));
    expect(handleSaveThresholds).toHaveBeenCalled();
  });
});
