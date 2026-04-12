/** @vitest-environment jsdom */
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
  Loader2: () => <span data-testid="loader-icon" />,
}));

vi.mock("@/components/ui/button", () => ({
  Button: ({
    children,
    onClick,
    disabled,
    className,
  }: {
    children: React.ReactNode;
    onClick?: () => void;
    disabled?: boolean;
    className?: string;
  }) => (
    <button className={className} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  ),
}));

vi.mock("@/components/ui/dialog", () => ({
  Dialog: ({ children, open }: { children: React.ReactNode; open: boolean }) =>
    open ? <div>{children}</div> : null,
  DialogContent: ({
    children,
    className,
  }: {
    children: React.ReactNode;
    className?: string;
  }) => <div className={className}>{children}</div>,
  DialogHeader: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  DialogTitle: ({ children }: { children: React.ReactNode }) => (
    <h2>{children}</h2>
  ),
}));

import { ToggleStatusDialog } from "./ToggleStatusDialog";

describe("ToggleStatusDialog", () => {
  const baseUser = {
    id: "user-1",
    name: "Ada Lovelace",
    email: "ada@example.com",
    role: "admin" as const,
    evaluations: 4,
  };

  it("renders the unsupported-status message for non-toggleable accounts", () => {
    const onOpenChange = vi.fn();

    render(
      <ToggleStatusDialog
        user={{ ...baseUser, status: "pending-verification" as const }}
        open
        onOpenChange={onOpenChange}
        onToggleStatus={vi.fn()}
      />
    );

    expect(screen.getByText("Change status")).toBeInTheDocument();
    expect(
      screen.getByText(/already active or deactivated/i)
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("deactivates active users after confirmation", () => {
    const onOpenChange = vi.fn();
    const onToggleStatus = vi.fn();

    render(
      <ToggleStatusDialog
        user={{ ...baseUser, status: "active" as const }}
        open
        onOpenChange={onOpenChange}
        onToggleStatus={onToggleStatus}
      />
    );

    expect(screen.getByText("Deactivate User")).toBeInTheDocument();
    expect(
      screen.getByText("This user will be unable to access the system.")
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Deactivate" }));

    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(onToggleStatus).toHaveBeenCalledWith("user-1");
  });

  it("activates deactivated users after confirmation", () => {
    const onOpenChange = vi.fn();
    const onToggleStatus = vi.fn();

    render(
      <ToggleStatusDialog
        user={{ ...baseUser, status: "deactivated" as const }}
        open
        onOpenChange={onOpenChange}
        onToggleStatus={onToggleStatus}
      />
    );

    expect(screen.getByText("Activate User")).toBeInTheDocument();
    expect(
      screen.queryByText("This user will be unable to access the system.")
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Activate" }));

    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(onToggleStatus).toHaveBeenCalledWith("user-1");
  });

  it("disables the action button for the current user or while loading", () => {
    const { rerender } = render(
      <ToggleStatusDialog
        user={{ ...baseUser, status: "active" as const }}
        open
        onOpenChange={vi.fn()}
        onToggleStatus={vi.fn()}
        isCurrentUser
      />
    );

    expect(screen.getByRole("button", { name: "Deactivate" })).toBeDisabled();

    rerender(
      <ToggleStatusDialog
        user={{ ...baseUser, status: "deactivated" as const }}
        open
        onOpenChange={vi.fn()}
        onToggleStatus={vi.fn()}
        isLoading
      />
    );

    expect(screen.getByRole("button", { name: "Cancel" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Activate" })).toBeDisabled();
    expect(screen.getByTestId("loader-icon")).toBeInTheDocument();
  });
});
