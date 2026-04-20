/** @vitest-environment jsdom */
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
  ChevronDown: () => <span data-testid="chevron-icon" />,
  Funnel: () => <span data-testid="funnel-icon" />,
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
  DropdownMenu: ({
    children,
    onOpenChange,
  }: {
    children: React.ReactNode;
    onOpenChange?: (open: boolean) => void;
  }) => (
    <div>
      <button onClick={() => onOpenChange?.(true)}>open-filter-menu</button>
      <button onClick={() => onOpenChange?.(false)}>close-filter-menu</button>
      {children}
    </div>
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
  }) => (
    <div data-testid="filter-content" className={className}>
      {children}
    </div>
  ),
  DropdownMenuSub: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  DropdownMenuSubTrigger: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  DropdownMenuSubContent: ({
    children,
    className,
  }: {
    children: React.ReactNode;
    className?: string;
  }) => (
    <div data-testid="filter-sub-content" className={className}>
      {children}
    </div>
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

import { UserListFilterDropdown } from "./UserListFilterDropdown";

describe("UserListFilterDropdown", () => {
  const defaultProps = {
    filterMenuOpen: true,
    onFilterMenuOpenChange: vi.fn(),
    filterRoleOpen: true,
    onFilterRoleOpenChange: vi.fn(),
    filterStatusOpen: true,
    onFilterStatusOpenChange: vi.fn(),
    selectedRole: "admin" as const,
    onRoleChange: vi.fn(),
    selectedStatus: "pending-verification" as const,
    onStatusChange: vi.fn(),
    filterContentZ: "z-[118]",
    filterSubZ: "z-[119]",
  };

  it("renders the filter trigger and z-index classes", () => {
    render(<UserListFilterDropdown {...defaultProps} />);

    expect(screen.getByRole("button", { name: "Filter" })).toBeInTheDocument();
    expect(screen.getByTestId("filter-content")).toHaveClass("z-[118]");
    expect(screen.getAllByTestId("filter-sub-content")[0]).toHaveClass(
      "z-[119]"
    );
  });

  it("calls the role and status callbacks for filter selections", () => {
    render(<UserListFilterDropdown {...defaultProps} />);

    fireEvent.click(screen.getByRole("button", { name: "Evaluator" }));
    fireEvent.click(
      screen.getByRole("button", { name: "Expired verification" })
    );

    expect(defaultProps.onRoleChange).toHaveBeenCalledWith("evaluator");
    expect(defaultProps.onStatusChange).toHaveBeenCalledWith("unverified");
  });

  it("highlights the selected role and status options", () => {
    render(<UserListFilterDropdown {...defaultProps} />);

    expect(screen.getByRole("button", { name: "Admin" })).toHaveClass(
      "bg-accent/80"
    );
    expect(
      screen.getByRole("button", { name: "Pending verification" })
    ).toHaveClass("bg-accent/80");
  });

  it("resets submenus when the main filter menu closes", () => {
    render(<UserListFilterDropdown {...defaultProps} />);

    fireEvent.click(screen.getByRole("button", { name: "open-filter-menu" }));
    fireEvent.click(screen.getByRole("button", { name: "close-filter-menu" }));

    expect(defaultProps.onFilterMenuOpenChange).toHaveBeenNthCalledWith(
      1,
      true
    );
    expect(defaultProps.onFilterMenuOpenChange).toHaveBeenNthCalledWith(
      2,
      false
    );
    expect(defaultProps.onFilterRoleOpenChange).toHaveBeenCalledWith(false);
    expect(defaultProps.onFilterStatusOpenChange).toHaveBeenCalledWith(false);
  });

  it("does not highlight filter options that are not selected", () => {
    render(<UserListFilterDropdown {...defaultProps} />);

    expect(screen.getByRole("button", { name: "Evaluator" })).not.toHaveClass(
      "bg-blue-50"
    );
    expect(
      screen.getByRole("button", { name: "Expired verification" })
    ).not.toHaveClass("bg-blue-50");
  });
});
