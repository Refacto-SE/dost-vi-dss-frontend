/** @vitest-environment jsdom */
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { UserListItem } from "./UserListItem";

const useAuthMock = vi.fn();
const useTourSyncedUserActionsMenuMock = vi.fn();
const userDetailsDialogMock = vi.fn();
const deleteUserDialogMock = vi.fn();
const toggleStatusDialogMock = vi.fn();

vi.mock("lucide-react", () => ({
  CheckCircle: () => <span data-testid="check-circle-icon" />,
  XCircle: () => <span data-testid="x-circle-icon" />,
  Mail: () => <span data-testid="mail-icon" />,
  Shield: () => <span data-testid="shield-icon" />,
  Clock3: () => <span data-testid="clock-icon" />,
  MoreVertical: () => <span data-testid="more-icon" />,
  Trash2: () => <span data-testid="trash-icon" />,
  UserX: () => <span data-testid="user-x-icon" />,
  UserCheck: () => <span data-testid="user-check-icon" />,
  RefreshCw: () => <span data-testid="refresh-icon" />,
  KeyRound: () => <span data-testid="key-round-icon" />,
  Loader2: () => <span data-testid="loader-icon" />,
  X: () => <span data-testid="x-icon" />,
}));

vi.mock("@/contexts/auth.context", () => ({
  useAuth: () => useAuthMock(),
}));

vi.mock("@/hooks/user-management/useTourSyncedUserActionsMenu", () => ({
  useTourSyncedUserActionsMenu: (ref: unknown) =>
    useTourSyncedUserActionsMenuMock(ref),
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
    onKeyDown,
    disabled,
    className,
  }: {
    children: React.ReactNode;
    onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
    onKeyDown?: (event: React.KeyboardEvent<HTMLButtonElement>) => void;
    disabled?: boolean;
    className?: string;
  }) => (
    <button
      className={className}
      onClick={onClick}
      onKeyDown={onKeyDown}
      disabled={disabled}
    >
      {children}
    </button>
  ),
}));

vi.mock("@/components/ui/skeleton", () => ({
  Skeleton: ({ className }: { className?: string }) => (
    <div data-testid="skeleton" className={className} />
  ),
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
  DropdownMenuItem: ({
    children,
    onClick,
    disabled,
    className,
  }: {
    children: React.ReactNode;
    onClick?: (event: { stopPropagation: () => void }) => void;
    disabled?: boolean;
    className?: string;
  }) => (
    <button
      className={className}
      disabled={disabled}
      onClick={() => onClick?.({ stopPropagation: vi.fn() })}
    >
      {children}
    </button>
  ),
}));

vi.mock(
  "@/components/user-management/user-list-items/user-details-dialog/UserDetailsDialog",
  () => ({
    UserDetailsDialog: (props: Record<string, unknown>) => {
      userDetailsDialogMock(props);
      return <div data-testid="details-dialog" />;
    },
  })
);

vi.mock(
  "@/components/user-management/user-list-items/delete-user-dialog/DeleteUserDialog",
  () => ({
    DeleteUserDialog: (props: Record<string, unknown>) => {
      deleteUserDialogMock(props);
      return <div data-testid="delete-dialog" />;
    },
  })
);

vi.mock(
  "@/components/user-management/user-list-items/toggle-status-dialog/ToggleStatusDialog",
  () => ({
    ToggleStatusDialog: (props: Record<string, unknown>) => {
      toggleStatusDialogMock(props);
      return <div data-testid="toggle-dialog" />;
    },
  })
);

describe("UserListItem", () => {
  const baseUser = {
    id: "user-1",
    name: "Ada Lovelace",
    email: "ada@example.com",
    role: "admin" as const,
    status: "active" as const,
    evaluations: 1,
  };

  beforeEach(() => {
    vi.clearAllMocks();
    useAuthMock.mockReturnValue({ user: { id: "another-user" } });
    useTourSyncedUserActionsMenuMock.mockReturnValue({
      open: true,
      onOpenChange: vi.fn(),
      contentClassName: "tour-menu",
    });
  });

  it("renders user content and opens details from card click or keyboard", () => {
    render(
      <UserListItem
        user={baseUser}
        onResendTempPassword={vi.fn()}
        onToggleStatus={vi.fn()}
        onDelete={vi.fn()}
        onAdminResetPassword={vi.fn()}
      />
    );

    expect(screen.getByText("Ada Lovelace")).toBeInTheDocument();
    expect(screen.getByText("Admin")).toBeInTheDocument();
    expect(screen.getByText("active")).toBeInTheDocument();
    expect(screen.getByText("1 evaluation")).toBeInTheDocument();
    expect(screen.getByText("AL")).toBeInTheDocument();

    const card = screen.getByRole("button", { name: /ada lovelace/i });
    fireEvent.click(card);

    expect(userDetailsDialogMock.mock.lastCall?.[0]).toMatchObject({
      user: baseUser,
      open: true,
    });

    fireEvent.keyDown(card, { key: "Enter" });

    expect(userDetailsDialogMock.mock.lastCall?.[0]).toMatchObject({
      open: true,
    });
  });

  it("shows current-user state, hides actions, and passes isCurrentUser to the dialog", () => {
    useAuthMock.mockReturnValue({ user: { id: "user-1" } });

    render(
      <UserListItem
        user={{ ...baseUser, role: "evaluator" }}
        onResendTempPassword={vi.fn()}
        onToggleStatus={vi.fn()}
        onDelete={vi.fn()}
        onAdminResetPassword={vi.fn()}
      />
    );

    expect(screen.getByText("• You")).toBeInTheDocument();
    expect(screen.queryByTestId("dropdown-menu")).not.toBeInTheDocument();
    expect(toggleStatusDialogMock.mock.lastCall?.[0]).toMatchObject({
      isCurrentUser: true,
    });
  });

  it("renders resend verification for unverified users and opens delete dialog", () => {
    const onResendTempPassword = vi.fn();

    render(
      <UserListItem
        user={{ ...baseUser, status: "unverified" }}
        onResendTempPassword={onResendTempPassword}
        onToggleStatus={vi.fn()}
        onDelete={vi.fn()}
        onAdminResetPassword={vi.fn()}
      />
    );

    expect(screen.getByText("– expired verification")).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /activate|deactivate/i })
    ).not.toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: "Resend Verification" })
    );
    expect(onResendTempPassword).toHaveBeenCalledWith("user-1");

    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    expect(deleteUserDialogMock.mock.lastCall?.[0]).toMatchObject({
      open: true,
    });
  });

  it("opens the status dialog from the actions menu for toggleable users", () => {
    render(
      <UserListItem
        user={{ ...baseUser, status: "deactivated" }}
        onResendTempPassword={vi.fn()}
        onToggleStatus={vi.fn()}
        onDelete={vi.fn()}
        onAdminResetPassword={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Activate" }));

    expect(toggleStatusDialogMock.mock.lastCall?.[0]).toMatchObject({
      open: true,
      isCurrentUser: false,
    });
  });

  it("renders the loading state without card interaction", () => {
    render(
      <UserListItem
        user={baseUser}
        onResendTempPassword={vi.fn()}
        onToggleStatus={vi.fn()}
        onDelete={vi.fn()}
        onAdminResetPassword={vi.fn()}
        isLoading
      />
    );

    expect(screen.getAllByTestId("skeleton")).toHaveLength(4);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(userDetailsDialogMock.mock.lastCall?.[0]).toMatchObject({
      open: false,
    });
  });

  it("does not open details when the actions trigger is clicked", () => {
    render(
      <UserListItem
        user={baseUser}
        onResendTempPassword={vi.fn()}
        onToggleStatus={vi.fn()}
        onDelete={vi.fn()}
        onAdminResetPassword={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "" }));

    expect(userDetailsDialogMock.mock.lastCall?.[0]).toMatchObject({
      open: false,
    });
  });
});
