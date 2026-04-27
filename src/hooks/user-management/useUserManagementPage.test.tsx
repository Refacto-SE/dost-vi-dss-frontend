/** @vitest-environment jsdom */
import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { SignupData } from "@/types/auth/auth.types";

const toastErrorMock = vi.fn();
const toastSuccessMock = vi.fn();
const getErrorMessageMock = vi.fn((error) => String(error));

const usePersistedPageParamMock = vi.fn();
const useUsersMock = vi.fn();
const useUserSummaryMock = vi.fn();
const useCreateUserMock = vi.fn();
const useUpdateUserStatusMock = vi.fn();
const useDeleteUserMock = vi.fn();
const useResendTempPasswordMock = vi.fn();
const useAdminResetPasswordMock = vi.fn();

vi.mock("sonner", () => ({
  toast: {
    error: (...args: unknown[]) => toastErrorMock(...args),
    success: (...args: unknown[]) => toastSuccessMock(...args),
  },
}));

vi.mock("@/lib/errors", () => ({
  getErrorMessage: (error: unknown) => getErrorMessageMock(error),
}));

vi.mock("@/hooks/user-management", () => ({
  usePersistedPageParam: (...args: unknown[]) =>
    usePersistedPageParamMock(...args),
  useUsers: (...args: unknown[]) => useUsersMock(...args),
  useUserSummary: (...args: unknown[]) => useUserSummaryMock(...args),
  useCreateUser: (...args: unknown[]) => useCreateUserMock(...args),
  useUpdateUserStatus: (...args: unknown[]) => useUpdateUserStatusMock(...args),
  useDeleteUser: (...args: unknown[]) => useDeleteUserMock(...args),
  useResendTempPassword: (...args: unknown[]) =>
    useResendTempPasswordMock(...args),
  useAdminResetPassword: (...args: unknown[]) =>
    useAdminResetPasswordMock(...args),
}));

import { INITIAL_USER_FORM_STATE } from "@/constant/user-management";
import { useUserManagementPage } from "./useUserManagementPage";

describe("useUserManagementPage", () => {
  const createMutateAsync = vi.fn();
  const updateStatusMutateAsync = vi.fn();
  const deleteMutateAsync = vi.fn();
  const resendMutateAsync = vi.fn();
  const handlePageChange = vi.fn();

  const users = [
    {
      id: "1",
      name: "Charlie",
      email: "charlie@example.com",
      role: "admin" as const,
      status: "active" as const,
      evaluations: 3,
      created_at: "2026-01-03 10:00:00",
    },
    {
      id: "2",
      name: "Alice",
      email: "alice@example.com",
      role: "evaluator" as const,
      status: "unverified" as const,
      evaluations: 1,
      created_at: "2026-01-01 10:00:00",
    },
    {
      id: "3",
      name: "Bob",
      email: "bob@example.com",
      role: "admin" as const,
      status: "deactivated" as const,
      evaluations: 8,
      created_at: "2026-01-02 10:00:00",
    },
  ];
  const validNewUser: SignupData = {
    firstName: "Ada",
    lastName: "Lovelace",
    email: "ada@example.com",
    password: "",
    office: "Main Office",
    position: "Director",
    role: "ADMIN",
  };

  beforeEach(() => {
    vi.clearAllMocks();

    usePersistedPageParamMock.mockReturnValue({
      currentPage: 2,
      handlePageChange,
    });
    useUsersMock.mockReturnValue({
      data: {
        users,
        pagination: {
          page: 2,
          limit: 5,
          itemCount: 3,
          pageCount: 2,
          totalCount: 3,
          hasPreviousPage: true,
          hasNextPage: false,
        },
      },
      error: null,
      isLoading: false,
    });
    useUserSummaryMock.mockReturnValue({
      data: undefined,
      isLoading: false,
    });
    useCreateUserMock.mockReturnValue({
      mutateAsync: createMutateAsync,
      isPending: false,
    });
    useUpdateUserStatusMock.mockReturnValue({
      mutateAsync: updateStatusMutateAsync,
    });
    useDeleteUserMock.mockReturnValue({
      mutateAsync: deleteMutateAsync,
    });
    useResendTempPasswordMock.mockReturnValue({
      mutateAsync: resendMutateAsync,
    });
    useAdminResetPasswordMock.mockReturnValue({
      mutateAsync: vi.fn(),
    });
  });

  it("returns sorted users and a calculated fallback summary", () => {
    const { result } = renderHook(() => useUserManagementPage());

    expect(result.current.currentPage).toBe(2);
    expect(result.current.serverPagination.pageCount).toBe(2);
    expect(result.current.paginatedUsers.map((user) => user.name)).toEqual([
      "Alice",
      "Bob",
      "Charlie",
    ]);
    expect(result.current.effectiveSummary).toEqual({
      totalUsers: 3,
      adminCount: 2,
      evaluatorCount: 1,
      totalEvaluations: 12,
    });
  });

  it("filters and re-sorts users when the filter state changes", () => {
    const { result } = renderHook(() => useUserManagementPage());

    act(() => {
      result.current.setSelectedRole("admin");
      result.current.setSelectedStatus("deactivated");
      result.current.setSelectedSort("evaluations-desc");
    });

    expect(result.current.paginatedUsers.map((user) => user.name)).toEqual([
      "Bob",
    ]);
  });

  it("shows an error when adding a user with missing required fields", async () => {
    const { result } = renderHook(() => useUserManagementPage());

    await act(async () => {
      await result.current.handleAddUser();
    });

    expect(createMutateAsync).not.toHaveBeenCalled();
    expect(toastErrorMock).toHaveBeenCalledWith(
      "Please fill in all required fields"
    );
  });

  it("creates a user successfully and resets the form state", async () => {
    createMutateAsync.mockResolvedValue({ name: "Ada Lovelace" });

    const { result } = renderHook(() => useUserManagementPage());

    act(() => {
      result.current.setIsAddUserOpen(true);
      result.current.setNewUser(validNewUser);
    });

    await act(async () => {
      await result.current.handleAddUser();
    });

    expect(createMutateAsync).toHaveBeenCalledWith(validNewUser);
    expect(result.current.newUser).toEqual(INITIAL_USER_FORM_STATE);
    expect(result.current.isAddUserOpen).toBe(false);
    expect(toastSuccessMock).toHaveBeenCalledWith(
      "User Ada Lovelace added successfully"
    );
  });

  it("toggles active users, deletes users, and resends verification when allowed", async () => {
    updateStatusMutateAsync.mockResolvedValue({});
    deleteMutateAsync.mockResolvedValue({});
    resendMutateAsync.mockResolvedValue({});

    const { result } = renderHook(() => useUserManagementPage());

    await act(async () => {
      await result.current.handleToggleStatus("1");
      await result.current.handleDeleteUser("3");
      await result.current.handleResendTempPassword("2");
    });

    expect(updateStatusMutateAsync).toHaveBeenCalledWith({
      userId: "1",
      status: "DEACTIVATED",
    });
    expect(deleteMutateAsync).toHaveBeenCalledWith("3");
    expect(resendMutateAsync).toHaveBeenCalledWith("2");
    expect(toastSuccessMock).toHaveBeenCalledWith("Charlie status updated");
    expect(toastSuccessMock).toHaveBeenCalledWith("Bob removed from system");
    expect(toastSuccessMock).toHaveBeenCalledWith(
      "Temporary password resent successfully"
    );
    expect(result.current.loadingUserIds.size).toBe(0);
  });

  it("blocks resend verification for users with the wrong status", async () => {
    const { result } = renderHook(() => useUserManagementPage());

    await act(async () => {
      await result.current.handleResendTempPassword("1");
    });

    expect(resendMutateAsync).not.toHaveBeenCalled();
    expect(toastErrorMock).toHaveBeenCalledWith(
      "Verification can only be resent for users with expired verification."
    );
  });
});
