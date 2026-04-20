/** @vitest-environment jsdom */
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
  ArrowUpDown: () => <span data-testid="arrow-icon" />,
  ChevronDown: () => <span data-testid="chevron-icon" />,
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
      <button onClick={() => onOpenChange?.(true)}>open-sort-menu</button>
      <button onClick={() => onOpenChange?.(false)}>close-sort-menu</button>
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
    <div data-testid="sort-content" className={className}>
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
    <div data-testid="sort-sub-content" className={className}>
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

import { UserListSortDropdown } from "./UserListSortDropdown";

describe("UserListSortDropdown", () => {
  const defaultProps = {
    sortMenuOpen: true,
    onSortMenuOpenChange: vi.fn(),
    sortNameOpen: true,
    onSortNameOpenChange: vi.fn(),
    sortDateOpen: true,
    onSortDateOpenChange: vi.fn(),
    sortEvalOpen: true,
    onSortEvalOpenChange: vi.fn(),
    selectedSort: "created-asc" as const,
    onSortChange: vi.fn(),
    selectedSortLabel: "Oldest",
    sortContentZ: "z-[118]",
    sortSubZ: "z-[119]",
  };

  it("renders the selected sort label and z-index classes", () => {
    render(<UserListSortDropdown {...defaultProps} />);

    expect(screen.getAllByText("Oldest")).toHaveLength(2);
    expect(screen.getByTestId("sort-content")).toHaveClass("z-[118]");
    expect(screen.getAllByTestId("sort-sub-content")[0]).toHaveClass("z-[119]");
  });

  it("calls the sort callback for each category option", () => {
    render(<UserListSortDropdown {...defaultProps} />);

    fireEvent.click(screen.getByRole("button", { name: "Z-A" }));
    fireEvent.click(screen.getByRole("button", { name: "Newest" }));
    fireEvent.click(screen.getByRole("button", { name: "Highest" }));

    expect(defaultProps.onSortChange).toHaveBeenNthCalledWith(1, "name-desc");
    expect(defaultProps.onSortChange).toHaveBeenNthCalledWith(
      2,
      "created-desc"
    );
    expect(defaultProps.onSortChange).toHaveBeenNthCalledWith(
      3,
      "evaluations-desc"
    );
  });

  it("highlights the selected sort option", () => {
    render(<UserListSortDropdown {...defaultProps} />);

    expect(screen.getByRole("button", { name: "Oldest" })).toHaveClass(
      "bg-accent/80"
    );
  });

  it("resets submenu state when the main sort menu closes", () => {
    render(<UserListSortDropdown {...defaultProps} />);

    fireEvent.click(screen.getByRole("button", { name: "open-sort-menu" }));
    fireEvent.click(screen.getByRole("button", { name: "close-sort-menu" }));

    expect(defaultProps.onSortMenuOpenChange).toHaveBeenNthCalledWith(1, true);
    expect(defaultProps.onSortMenuOpenChange).toHaveBeenNthCalledWith(2, false);
    expect(defaultProps.onSortNameOpenChange).toHaveBeenCalledWith(false);
    expect(defaultProps.onSortDateOpenChange).toHaveBeenCalledWith(false);
    expect(defaultProps.onSortEvalOpenChange).toHaveBeenCalledWith(false);
  });

  it("does not highlight sort options that are not selected", () => {
    render(<UserListSortDropdown {...defaultProps} />);

    expect(screen.getByRole("button", { name: "Newest" })).not.toHaveClass(
      "bg-blue-50"
    );
    expect(screen.getByRole("button", { name: "Highest" })).not.toHaveClass(
      "bg-blue-50"
    );
  });
});
