/** @vitest-environment jsdom */
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
  ArrowUpDown: () => <span data-testid="arrow-icon" />,
  ChevronDown: () => <span data-testid="chevron-icon" />,
  Funnel: () => <span data-testid="funnel-icon" />,
  Search: () => <span data-testid="search-icon" />,
}));

vi.mock("@/components/ui/input", () => ({
  Input: ({
    value,
    onChange,
    placeholder,
    className,
  }: {
    value: string;
    onChange: (event: { target: { value: string } }) => void;
    placeholder?: string;
    className?: string;
  }) => (
    <input
      aria-label="search users"
      className={className}
      placeholder={placeholder}
      value={value}
      onChange={(event) => onChange({ target: { value: event.target.value } })}
    />
  ),
}));

vi.mock("@/components/ui/button", () => ({
  Button: ({
    children,
    className,
  }: {
    children: React.ReactNode;
    className?: string;
  }) => <button className={className}>{children}</button>,
}));

vi.mock("@/components/ui/dropdown-menu", () => ({
  DropdownMenu: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="dropdown-menu">{children}</div>
  ),
  DropdownMenuTrigger: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  DropdownMenuContent: ({
    children,
    className,
  }: {
    children: React.ReactNode;
    className?: string;
  }) => <div className={className}>{children}</div>,
  DropdownMenuSub: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  DropdownMenuSubContent: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  DropdownMenuSubTrigger: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  DropdownMenuItem: ({
    children,
    className,
    onClick,
  }: {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
  }) => (
    <button className={className} onClick={onClick}>
      {children}
    </button>
  ),
}));

import { UserListControls } from "./UserListControls";

describe("UserListControls", () => {
  const defaultProps = {
    searchQuery: "john",
    onSearchQueryChange: vi.fn(),
    selectedRole: "evaluator" as const,
    onRoleChange: vi.fn(),
    selectedStatus: "deactivated" as const,
    onStatusChange: vi.fn(),
    selectedSort: "created-asc" as const,
    onSortChange: vi.fn(),
    selectedRoleLabel: "Evaluator",
    selectedStatusLabel: "Deactivated",
    selectedSortLabel: "Oldest",
  };

  it("renders the search field and results summary", () => {
    render(<UserListControls {...defaultProps} />);

    expect(
      screen.getByPlaceholderText("Search users by name or email...")
    ).toHaveValue("john");
    expect(screen.getAllByText("Evaluator")).toHaveLength(2);
    expect(screen.getAllByText("Deactivated")).toHaveLength(2);
    expect(screen.getAllByText("Oldest")).toHaveLength(3);
  });

  it("calls the search callback when the query changes", () => {
    render(<UserListControls {...defaultProps} />);

    fireEvent.change(screen.getByLabelText("search users"), {
      target: { value: "ada" },
    });

    expect(defaultProps.onSearchQueryChange).toHaveBeenCalledWith("ada");
  });

  it("calls the filter and sort callbacks for menu items", () => {
    render(<UserListControls {...defaultProps} />);

    fireEvent.click(screen.getByRole("button", { name: "Admin" }));
    fireEvent.click(screen.getByRole("button", { name: "Active" }));
    fireEvent.click(screen.getByRole("button", { name: "Newest" }));

    expect(defaultProps.onRoleChange).toHaveBeenCalledWith("admin");
    expect(defaultProps.onStatusChange).toHaveBeenCalledWith("active");
    expect(defaultProps.onSortChange).toHaveBeenCalledWith("created-desc");
  });

  it("marks the selected role, status, and sort options", () => {
    render(<UserListControls {...defaultProps} />);

    expect(screen.getByRole("button", { name: "Evaluator" })).toHaveClass(
      "bg-blue-50"
    );
    expect(screen.getByRole("button", { name: "Deactivated" })).toHaveClass(
      "bg-blue-50"
    );
    expect(screen.getByRole("button", { name: "Oldest" })).toHaveClass(
      "bg-blue-50"
    );
  });

  it("does not highlight options that are not selected", () => {
    render(<UserListControls {...defaultProps} />);

    expect(screen.getByRole("button", { name: "Admin" })).not.toHaveClass(
      "bg-blue-50"
    );
    expect(screen.getByRole("button", { name: "Active" })).not.toHaveClass(
      "bg-blue-50"
    );
    expect(screen.getByRole("button", { name: "Newest" })).not.toHaveClass(
      "bg-blue-50"
    );
  });
});
