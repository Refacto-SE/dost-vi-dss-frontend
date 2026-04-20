import { beforeEach, describe, expect, it, vi } from "vitest";

const useQueryMock = vi.fn();
const useMutationMock = vi.fn();
const useQueryClientMock = vi.fn();

vi.mock("@tanstack/react-query", () => ({
  useQuery: (...args: unknown[]) => useQueryMock(...args),
  useMutation: (...args: unknown[]) => useMutationMock(...args),
  useQueryClient: () => useQueryClientMock(),
}));

vi.mock("@/services/user.service", () => ({
  createUserByAdmin: vi.fn(),
  deleteUser: vi.fn(),
  getAllUsersAdmin: vi.fn(),
  getUsersSummary: vi.fn(),
  resendTempPassword: vi.fn(),
  updateUserStatus: vi.fn(),
}));

import {
  createUserByAdmin,
  deleteUser,
  getAllUsersAdmin,
  getUsersSummary,
  resendTempPassword,
  updateUserStatus,
} from "@/services/user.service";
import {
  useCreateUser,
  useDeleteUser,
  useResendTempPassword,
  useUpdateUserStatus,
  useUserSummary,
  useUsers,
  userKeys,
} from "./useUser";

describe("useUser hooks", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("builds stable query keys", () => {
    expect(userKeys.all).toEqual(["users"]);
    expect(userKeys.list(2, 5, "ada")).toEqual(["users", "list", 2, 5, "ada"]);
    expect(userKeys.summary()).toEqual(["users", "summary"]);
  });

  it("configures the users and summary queries", async () => {
    useQueryMock.mockReturnValue({} as ReturnType<typeof useUsers>);

    useUsers(2, 10, "ada");
    useUserSummary();

    const usersConfig = useQueryMock.mock.calls[0]?.[0] as {
      queryKey: readonly unknown[];
      queryFn: () => unknown;
    };
    const summaryConfig = useQueryMock.mock.calls[1]?.[0] as {
      queryKey: readonly unknown[];
      queryFn: () => unknown;
    };

    expect(usersConfig.queryKey).toEqual(["users", "list", 2, 10, "ada"]);
    await usersConfig.queryFn();
    expect(getAllUsersAdmin).toHaveBeenCalledWith(2, 10, "ada");

    expect(summaryConfig.queryKey).toEqual(["users", "summary"]);
    expect(summaryConfig.queryFn).toBe(getUsersSummary);
  });

  it("invalidates user queries after a successful create", async () => {
    const invalidateQueries = vi.fn().mockResolvedValue(undefined);
    useQueryClientMock.mockReturnValue({ invalidateQueries });
    useMutationMock.mockReturnValue({} as ReturnType<typeof useCreateUser>);

    useCreateUser();
    const mutationConfig = useMutationMock.mock.calls[0]?.[0] as {
      mutationFn: unknown;
      onSuccess: () => Promise<void>;
    };
    expect(mutationConfig.mutationFn).toBe(createUserByAdmin);

    await mutationConfig.onSuccess();

    expect(invalidateQueries).toHaveBeenNthCalledWith(1, {
      queryKey: ["users"],
    });
    expect(invalidateQueries).toHaveBeenNthCalledWith(2, {
      queryKey: ["users", "summary"],
    });
  });

  it("invalidates user queries after delete, status update, and resend", async () => {
    const invalidateQueries = vi.fn().mockResolvedValue(undefined);
    useQueryClientMock.mockReturnValue({ invalidateQueries });
    useMutationMock
      .mockReturnValueOnce({} as ReturnType<typeof useDeleteUser>)
      .mockReturnValueOnce({} as ReturnType<typeof useUpdateUserStatus>)
      .mockReturnValueOnce({} as ReturnType<typeof useResendTempPassword>);

    useDeleteUser();
    useUpdateUserStatus();
    useResendTempPassword();

    const deleteConfig = useMutationMock.mock.calls[0]?.[0] as {
      mutationFn: unknown;
      onSuccess: () => Promise<void>;
    };
    const statusConfig = useMutationMock.mock.calls[1]?.[0] as {
      mutationFn: unknown;
      onSuccess: () => Promise<void>;
    };
    const resendConfig = useMutationMock.mock.calls[2]?.[0] as {
      mutationFn: unknown;
      onSuccess: () => Promise<void>;
    };

    expect(deleteConfig.mutationFn).toBe(deleteUser);
    expect(statusConfig.mutationFn).toBe(updateUserStatus);
    expect(resendConfig.mutationFn).toBe(resendTempPassword);

    await deleteConfig.onSuccess();
    await statusConfig.onSuccess();
    await resendConfig.onSuccess();

    expect(invalidateQueries).toHaveBeenCalledTimes(6);
  });

  it("surfaces an error when query invalidation fails", async () => {
    const invalidateQueries = vi
      .fn()
      .mockResolvedValueOnce(undefined)
      .mockRejectedValueOnce(new Error("invalidate failed"));
    useQueryClientMock.mockReturnValue({ invalidateQueries });
    useMutationMock.mockReturnValue({} as ReturnType<typeof useCreateUser>);

    useCreateUser();
    const mutationConfig = useMutationMock.mock.calls[0]?.[0] as {
      onSuccess: () => Promise<void>;
    };

    await expect(mutationConfig.onSuccess()).rejects.toThrow(
      "invalidate failed"
    );
  });
});
