/** @vitest-environment jsdom */
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
  BriefcaseBusiness: () => <span data-testid="briefcase-icon" />,
  Building2: () => <span data-testid="building-icon" />,
  CalendarDays: () => <span data-testid="calendar-icon" />,
  Check: () => <span data-testid="check-icon" />,
  Mail: () => <span data-testid="mail-icon" />,
  UserRound: () => <span data-testid="user-round-icon" />,
}));

vi.mock("@/components/ui/badge", () => ({
  Badge: ({
    children,
    className,
  }: {
    children: React.ReactNode;
    className?: string;
  }) => <span className={className}>{children}</span>,
}));

vi.mock("@/components/ui/button", () => ({
  Button: ({
    children,
    onClick,
    className,
  }: {
    children: React.ReactNode;
    onClick?: () => void;
    className?: string;
  }) => (
    <button className={className} onClick={onClick}>
      {children}
    </button>
  ),
}));

vi.mock("@/components/ui/dialog", () => ({
  Dialog: ({ children, open }: { children: React.ReactNode; open: boolean }) =>
    open ? <div data-testid="dialog-root">{children}</div> : null,
  DialogContent: ({
    children,
    className,
  }: {
    children: React.ReactNode;
    className?: string;
  }) => <div className={className}>{children}</div>,
  DialogDescription: ({ children }: { children: React.ReactNode }) => (
    <p>{children}</p>
  ),
  DialogHeader: ({
    children,
    className,
  }: {
    children: React.ReactNode;
    className?: string;
  }) => <div className={className}>{children}</div>,
  DialogTitle: ({
    children,
    className,
  }: {
    children: React.ReactNode;
    className?: string;
  }) => <h2 className={className}>{children}</h2>,
}));

import { UserDetailsDialog } from "./UserDetailsDialog";

describe("UserDetailsDialog", () => {
  const baseUser = {
    id: "user-1",
    name: "Ada Lovelace",
    email: "ada@example.com",
    role: "admin" as const,
    status: "pending-verification" as const,
    position: "Scientist",
    office: "Central Office",
    evaluations: 7,
    created_at: "2026-01-15 12:00:00",
  };

  it("renders the user details, initials, and formatted created date", () => {
    render(<UserDetailsDialog user={baseUser} open onOpenChange={vi.fn()} />);

    expect(screen.getByText("User Details")).toBeInTheDocument();
    expect(screen.getByText("Ada Lovelace")).toBeInTheDocument();
    expect(screen.getByText("AL")).toBeInTheDocument();
    expect(screen.getByText("ada@example.com")).toBeInTheDocument();
    expect(screen.getByText("admin")).toBeInTheDocument();
    expect(screen.getByText("Pending verification")).toBeInTheDocument();
    expect(screen.getByText("Scientist")).toBeInTheDocument();
    expect(screen.getByText("Central Office")).toBeInTheDocument();
    expect(screen.getByText("7")).toBeInTheDocument();
    expect(screen.getByText("January 15, 2026")).toBeInTheDocument();
  });

  it("falls back to N/A for missing or invalid detail values", () => {
    render(
      <UserDetailsDialog
        user={{
          ...baseUser,
          role: "evaluator",
          status: "unverified",
          position: "",
          office: "",
          created_at: "not-a-date",
        }}
        open
        onOpenChange={vi.fn()}
      />
    );

    expect(screen.getByText("evaluator")).toBeInTheDocument();
    expect(screen.getByText("Expired verification")).toBeInTheDocument();
    expect(screen.getAllByText("N/A")).toHaveLength(3);
  });

  it("closes the dialog when the close button is clicked", () => {
    const onOpenChange = vi.fn();

    render(
      <UserDetailsDialog user={baseUser} open onOpenChange={onOpenChange} />
    );

    fireEvent.click(screen.getByRole("button", { name: "Close" }));

    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("does not render dialog content when closed", () => {
    render(
      <UserDetailsDialog user={baseUser} open={false} onOpenChange={vi.fn()} />
    );

    expect(screen.queryByText("User Details")).not.toBeInTheDocument();
  });
});
