/** @vitest-environment jsdom */
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { PaginationMeta, User } from "@/types/user-management";

const userListControlsMock = vi.fn();
const userListItemMock = vi.fn();
const generatePaginationItemsMock = vi.fn();

vi.mock("lucide-react", () => ({
  Users: () => <span data-testid="users-icon" />,
  SearchX: () => <span data-testid="search-x-icon" />,
}));

vi.mock("@/components/ui/card", () => ({
  Card: ({ children }: { children: React.ReactNode }) => (
    <section data-testid="card">{children}</section>
  ),
  CardHeader: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="card-header">{children}</div>
  ),
  CardTitle: ({ children }: { children: React.ReactNode }) => (
    <h2>{children}</h2>
  ),
  CardDescription: ({ children }: { children: React.ReactNode }) => (
    <p>{children}</p>
  ),
  CardContent: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="card-content">{children}</div>
  ),
}));

vi.mock("@/components/ui/pagination", () => ({
  Pagination: ({ children }: { children: React.ReactNode }) => (
    <nav data-testid="pagination">{children}</nav>
  ),
  PaginationContent: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  PaginationItem: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  PaginationLink: ({
    children,
    isActive,
    className,
    onClick,
  }: {
    children: React.ReactNode;
    isActive?: boolean;
    className?: string;
    onClick?: (event: { preventDefault: () => void }) => void;
  }) => (
    <button
      data-active={isActive ? "true" : "false"}
      className={className}
      onClick={() => onClick?.({ preventDefault: vi.fn() })}
    >
      {children}
    </button>
  ),
  PaginationPrevious: ({
    className,
    onClick,
  }: {
    className?: string;
    onClick?: (event: { preventDefault: () => void }) => void;
  }) => (
    <button
      aria-label="Previous"
      className={className}
      onClick={() => onClick?.({ preventDefault: vi.fn() })}
    >
      Previous
    </button>
  ),
  PaginationNext: ({
    className,
    onClick,
  }: {
    className?: string;
    onClick?: (event: { preventDefault: () => void }) => void;
  }) => (
    <button
      aria-label="Next"
      className={className}
      onClick={() => onClick?.({ preventDefault: vi.fn() })}
    >
      Next
    </button>
  ),
  PaginationEllipsis: () => <span>...</span>,
}));

vi.mock("@/components/ui/skeleton", () => ({
  Skeleton: ({ className }: { className?: string }) => (
    <div data-testid="skeleton" className={className} />
  ),
}));

vi.mock("@/components/user-management/user-list-items", () => ({
  UserListItem: (props: Record<string, unknown>) => {
    userListItemMock(props);
    return (
      <div data-testid="user-list-item">
        {String((props.user as { name: string }).name)}
      </div>
    );
  },
}));

vi.mock("@/components/user-management/user-list/user-list-controls", () => ({
  UserListControls: (props: Record<string, unknown>) => {
    userListControlsMock(props);
    return <div data-testid="user-list-controls" />;
  },
}));

vi.mock("@/utils/user-management", () => ({
  generatePaginationItems: (...args: unknown[]) =>
    generatePaginationItemsMock(...args),
}));

import { UserList } from "./UserList";

describe("UserList", () => {
  const paginationMeta = (
    pageCount: number,
    page: number = 2
  ): PaginationMeta => ({
    page,
    limit: 5,
    itemCount: 2,
    pageCount,
    totalCount: 2,
    hasPreviousPage: page > 1,
    hasNextPage: page < pageCount,
  });

  const defaultProps = {
    users: [
      {
        id: "user-1",
        name: "Ada Lovelace",
        email: "ada@example.com",
        role: "admin",
        status: "active",
        evaluations: 4,
      },
      {
        id: "user-2",
        name: "Grace Hopper",
        email: "grace@example.com",
        role: "evaluator",
        status: "pending-verification",
        evaluations: 7,
      },
    ] satisfies User[],
    searchQuery: "ada",
    onSearchQueryChange: vi.fn(),
    onToggleStatus: vi.fn(),
    onDelete: vi.fn(),
    currentPage: 2,
    onPageChange: vi.fn(),
    pagination: paginationMeta(5),
    isLoading: false,
    loadingUserIds: new Set<string>(["user-2"]),
    selectedRole: "admin" as const,
    onRoleChange: vi.fn(),
    selectedStatus: "pending-verification" as const,
    onStatusChange: vi.fn(),
    selectedSort: "evaluations-desc" as const,
    onSortChange: vi.fn(),
    onResendTempPassword: vi.fn(),
    onAdminResetPassword: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    generatePaginationItemsMock.mockReturnValue([1, 2, "ellipsis", 5]);
  });

  it("renders the header and passes derived labels to controls", () => {
    render(<UserList {...defaultProps} />);

    expect(screen.getByText("All Users")).toBeInTheDocument();
    expect(
      screen.getByText("Manage user accounts and permissions")
    ).toBeInTheDocument();

    expect(userListControlsMock).toHaveBeenCalledWith(
      expect.objectContaining({
        searchQuery: "ada",
        selectedRole: "admin",
        selectedStatus: "pending-verification",
        selectedSort: "evaluations-desc",
        selectedRoleLabel: "Admin",
        selectedStatusLabel: "Pending verification",
        selectedSortLabel: "Evaluations (Highest)",
      })
    );
  });

  it("renders skeleton placeholders while loading", () => {
    render(<UserList {...defaultProps} isLoading />);

    expect(screen.getAllByTestId("skeleton")).toHaveLength(45);
    expect(screen.queryByText("No user found.")).not.toBeInTheDocument();
    expect(screen.queryByTestId("user-list-item")).not.toBeInTheDocument();
  });

  it("renders the empty state when there are no users", () => {
    render(<UserList {...defaultProps} users={[]} />);

    expect(screen.getByText("No users match your search")).toBeInTheDocument();
    expect(screen.queryByTestId("user-list-item")).not.toBeInTheDocument();
  });

  it("renders user items and marks only loading ids as loading", () => {
    render(<UserList {...defaultProps} />);

    expect(screen.getAllByTestId("user-list-item")).toHaveLength(2);
    expect(userListItemMock).toHaveBeenNthCalledWith(
      1,
      expect.objectContaining({
        user: expect.objectContaining({ id: "user-1", name: "Ada Lovelace" }),
        onResendTempPassword: defaultProps.onResendTempPassword,
        onToggleStatus: defaultProps.onToggleStatus,
        onDelete: defaultProps.onDelete,
        isLoading: false,
      })
    );
    expect(userListItemMock).toHaveBeenNthCalledWith(
      2,
      expect.objectContaining({
        user: expect.objectContaining({ id: "user-2", name: "Grace Hopper" }),
        isLoading: true,
      })
    );
  });

  it("renders pagination and handles previous, page, and next navigation", () => {
    render(<UserList {...defaultProps} />);

    expect(generatePaginationItemsMock).toHaveBeenCalledWith(2, 5);
    expect(screen.getByTestId("pagination")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Previous" }));
    fireEvent.click(screen.getByRole("button", { name: "5" }));
    fireEvent.click(screen.getByRole("button", { name: "Next" }));

    expect(defaultProps.onPageChange).toHaveBeenNthCalledWith(1, 1);
    expect(defaultProps.onPageChange).toHaveBeenNthCalledWith(2, 5);
    expect(defaultProps.onPageChange).toHaveBeenNthCalledWith(3, 3);
  });

  it("prevents previous and next from changing page at the bounds", () => {
    const onPageChange = vi.fn();

    const { rerender } = render(
      <UserList
        {...defaultProps}
        currentPage={1}
        onPageChange={onPageChange}
        pagination={paginationMeta(5, 1)}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Previous" }));
    expect(onPageChange).not.toHaveBeenCalled();

    rerender(
      <UserList
        {...defaultProps}
        currentPage={5}
        onPageChange={onPageChange}
        pagination={paginationMeta(5, 5)}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(onPageChange).not.toHaveBeenCalled();
  });

  it("hides pagination when only one page exists or page change is unavailable", () => {
    const { rerender } = render(
      <UserList {...defaultProps} pagination={paginationMeta(1, 1)} />
    );

    expect(screen.queryByTestId("pagination")).not.toBeInTheDocument();

    rerender(<UserList {...defaultProps} onPageChange={undefined} />);

    expect(screen.queryByTestId("pagination")).not.toBeInTheDocument();
  });
});
