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
  DialogContent: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  DialogHeader: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  DialogTitle: ({ children }: { children: React.ReactNode }) => (
    <h2>{children}</h2>
  ),
}));

import { DeleteUserDialog } from "./DeleteUserDialog";

describe("DeleteUserDialog", () => {
  const user = {
    id: "user-1",
    name: "Ada Lovelace",
    email: "ada@example.com",
    role: "admin" as const,
    status: "active" as const,
    evaluations: 4,
  };

  it("renders the confirmation message", () => {
    render(
      <DeleteUserDialog
        user={user}
        open
        onOpenChange={vi.fn()}
        onDelete={vi.fn()}
      />
    );

    expect(screen.getByText("Confirm Delete")).toBeInTheDocument();
    expect(
      screen.getByText(
        (_, node) =>
          node?.textContent === "Are you sure you want to delete Ada Lovelace?"
      )
    ).toBeInTheDocument();
  });

  it("closes without deleting when cancel is clicked", () => {
    const onOpenChange = vi.fn();
    const onDelete = vi.fn();

    render(
      <DeleteUserDialog
        user={user}
        open
        onOpenChange={onOpenChange}
        onDelete={onDelete}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));

    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(onDelete).not.toHaveBeenCalled();
  });

  it("closes and deletes the user when delete is clicked", () => {
    const onOpenChange = vi.fn();
    const onDelete = vi.fn();

    render(
      <DeleteUserDialog
        user={user}
        open
        onOpenChange={onOpenChange}
        onDelete={onDelete}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Delete" }));

    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(onDelete).toHaveBeenCalledWith("user-1");
  });

  it("disables actions and shows the loader while deleting", () => {
    render(
      <DeleteUserDialog
        user={user}
        open
        onOpenChange={vi.fn()}
        onDelete={vi.fn()}
        isLoading
      />
    );

    expect(screen.getByRole("button", { name: "Cancel" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Delete" })).toBeDisabled();
    expect(screen.getByTestId("loader-icon")).toBeInTheDocument();
  });
});
