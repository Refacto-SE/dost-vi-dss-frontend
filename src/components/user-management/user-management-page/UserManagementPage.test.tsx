/** @vitest-environment jsdom */
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mockUseUserManagementPage = vi.fn();
const mockUseOnboardingTour = vi.fn();

type AddUserDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  newUser: unknown;
  setNewUser: (user: unknown) => void;
  onAddUser: () => void;
  isSubmitting: boolean;
};

type UserStatsCardsProps = {
  totalUsers: number;
  adminCount: number;
  evaluatorCount: number;
  totalEvaluations: number;
  isLoading: boolean;
};

type UserListProps = {
  users: unknown[];
  onResendTempPassword: (id: string) => void;
  loadingUserIds: string[];
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
  onToggleStatus: (id: string) => void;
  onDelete: (id: string) => void;
  currentPage: number;
  onPageChange: (page: number) => void;
  pagination: unknown;
  isLoading: boolean;
  selectedRole: string;
  onRoleChange: (role: string) => void;
  selectedStatus: string;
  onStatusChange: (status: string) => void;
  selectedSort: string;
  onSortChange: (sort: string) => void;
};

type UserManagementTourProps = {
  onComplete: () => void;
};

let addUserDialogProps: AddUserDialogProps | undefined;
let userStatsCardsProps: UserStatsCardsProps | undefined;
let userListProps: UserListProps | undefined;
let userManagementTourProps: UserManagementTourProps | undefined;

vi.mock("@/hooks/user-management", () => ({
  useUserManagementPage: () => mockUseUserManagementPage(),
}));

vi.mock("@/hooks/useOnboardingTour", () => ({
  useOnboardingTour: () => mockUseOnboardingTour(),
}));

vi.mock("@/components/ui/", () => ({
  AddUserDialog: (props: AddUserDialogProps) => {
    addUserDialogProps = props;

    return (
      <div data-testid="add-user-dialog">
        <span>{props.open ? "open" : "closed"}</span>
        <span>{props.isSubmitting ? "submitting" : "idle"}</span>
        <button onClick={() => props.onOpenChange(false)}>close-dialog</button>
      </div>
    );
  },
}));

vi.mock("@/components/user-management/user-stats", () => ({
  UserStatsCards: (props: UserStatsCardsProps) => {
    userStatsCardsProps = props;

    return (
      <div data-testid="user-stats-cards">
        {JSON.stringify({
          totalUsers: props.totalUsers,
          adminCount: props.adminCount,
          evaluatorCount: props.evaluatorCount,
          totalEvaluations: props.totalEvaluations,
          isLoading: props.isLoading,
        })}
      </div>
    );
  },
}));

vi.mock("@/components/user-management/user-list", () => ({
  UserList: (props: UserListProps) => {
    userListProps = props;

    return (
      <div data-testid="user-list">
        <div>{props.searchQuery}</div>
        <div>{props.selectedRole}</div>
        <div>{props.selectedStatus}</div>
        <div>{props.selectedSort}</div>
        <div>{props.currentPage}</div>
        <button onClick={() => props.onSearchQueryChange("Ada")}>
          search-change
        </button>
        <button onClick={() => props.onRoleChange("Admin")}>role-change</button>
        <button onClick={() => props.onStatusChange("Active")}>
          status-change
        </button>
        <button onClick={() => props.onSortChange("name-desc")}>
          sort-change
        </button>
      </div>
    );
  },
}));

vi.mock("@/components/user-management/user-management-tour", () => ({
  UserManagementTour: ({ onComplete }: UserManagementTourProps) => {
    userManagementTourProps = { onComplete };

    return <button onClick={onComplete}>complete-tour</button>;
  },
}));

import { UserManagement } from "./UserManagementPage";

describe("UserManagement", () => {
  const setSearchQuery = vi.fn();
  const handlePageChange = vi.fn();
  const setSelectedRole = vi.fn();
  const setSelectedStatus = vi.fn();
  const setSelectedSort = vi.fn();
  const setIsAddUserOpen = vi.fn();
  const setNewUser = vi.fn();
  const handleAddUser = vi.fn();
  const handleToggleStatus = vi.fn();
  const handleDeleteUser = vi.fn();
  const handleResendTempPassword = vi.fn();
  const markPageTourDone = vi.fn();
  const shouldShowTour = vi.fn();

  const defaultHookState = {
    searchQuery: "john",
    setSearchQuery,
    currentPage: 3,
    handlePageChange,
    selectedRole: "Evaluator",
    setSelectedRole,
    selectedStatus: "Inactive",
    setSelectedStatus,
    selectedSort: "name-asc",
    setSelectedSort,
    isAddUserOpen: true,
    setIsAddUserOpen,
    loadingUserIds: ["user-1"],
    newUser: { email: "john@example.com" },
    setNewUser,
    paginatedUsers: [{ id: "user-1", name: "John Doe" }],
    effectiveSummary: {
      totalUsers: 20,
      adminCount: 5,
      evaluatorCount: 10,
      totalEvaluations: 40,
    },
    serverPagination: { totalPages: 4, totalCount: 20, limit: 5, offset: 10 },
    usersLoading: false,
    summaryLoading: true,
    isCreatingUser: false,
    handleAddUser,
    handleToggleStatus,
    handleDeleteUser,
    handleResendTempPassword,
  };

  beforeEach(() => {
    vi.clearAllMocks();
    addUserDialogProps = undefined;
    userStatsCardsProps = undefined;
    userListProps = undefined;
    userManagementTourProps = undefined;

    shouldShowTour.mockReturnValue(false);
    mockUseOnboardingTour.mockReturnValue({
      shouldShowTour,
      markPageTourDone,
    });
    mockUseUserManagementPage.mockReturnValue(defaultHookState);
  });

  it("renders the page content and passes hook state to child components", () => {
    render(<UserManagement />);

    expect(
      screen.getByRole("heading", { name: "User Management" })
    ).toBeInTheDocument();
    expect(
      screen.getByText("Manage system users and permissions")
    ).toBeInTheDocument();

    expect(addUserDialogProps).toMatchObject({
      open: true,
      newUser: { email: "john@example.com" },
      isSubmitting: false,
      onOpenChange: setIsAddUserOpen,
      setNewUser,
      onAddUser: handleAddUser,
    });

    expect(userStatsCardsProps).toEqual({
      totalUsers: 20,
      adminCount: 5,
      evaluatorCount: 10,
      totalEvaluations: 40,
      isLoading: true,
    });

    expect(userListProps).toMatchObject({
      users: [{ id: "user-1", name: "John Doe" }],
      onResendTempPassword: handleResendTempPassword,
      loadingUserIds: ["user-1"],
      searchQuery: "john",
      onToggleStatus: handleToggleStatus,
      onDelete: handleDeleteUser,
      currentPage: 3,
      onPageChange: handlePageChange,
      pagination: { totalPages: 4, totalCount: 20, limit: 5, offset: 10 },
      isLoading: false,
      selectedRole: "Evaluator",
      selectedStatus: "Inactive",
      selectedSort: "name-asc",
      onSortChange: setSelectedSort,
    });

    expect(shouldShowTour).toHaveBeenCalledWith("user-management");
  });

  it("resets pagination when the search query changes", async () => {
    render(<UserManagement />);
    fireEvent.click(screen.getByRole("button", { name: "search-change" }));

    expect(setSearchQuery).toHaveBeenCalledWith("Ada");
    expect(handlePageChange).toHaveBeenCalledWith(1);
  });

  it("resets pagination when the role or status filters change", async () => {
    render(<UserManagement />);
    fireEvent.click(screen.getByRole("button", { name: "role-change" }));
    fireEvent.click(screen.getByRole("button", { name: "status-change" }));

    expect(setSelectedRole).toHaveBeenCalledWith("Admin");
    expect(setSelectedStatus).toHaveBeenCalledWith("Active");
    expect(handlePageChange).toHaveBeenNthCalledWith(1, 1);
    expect(handlePageChange).toHaveBeenNthCalledWith(2, 1);
  });

  it("updates the selected sort without resetting the page", async () => {
    render(<UserManagement />);
    fireEvent.click(screen.getByRole("button", { name: "sort-change" }));

    expect(setSelectedSort).toHaveBeenCalledWith("name-desc");
    expect(handlePageChange).not.toHaveBeenCalled();
  });

  it("renders the onboarding tour and marks it complete", async () => {
    shouldShowTour.mockReturnValue(true);

    render(<UserManagement />);

    expect(
      screen.getByRole("button", { name: "complete-tour" })
    ).toBeInTheDocument();
    expect(userManagementTourProps).toBeDefined();

    fireEvent.click(screen.getByRole("button", { name: "complete-tour" }));

    expect(markPageTourDone).toHaveBeenCalledWith("user-management");
  });

  it("does not render the onboarding tour when it should stay hidden", () => {
    shouldShowTour.mockReturnValue(false);

    render(<UserManagement />);

    expect(
      screen.queryByRole("button", { name: "complete-tour" })
    ).not.toBeInTheDocument();
    expect(userManagementTourProps).toBeUndefined();
  });
});
