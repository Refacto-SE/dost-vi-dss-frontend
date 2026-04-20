import { beforeEach, describe, expect, it, vi } from "vitest";
import type { SignupData } from "@/types/auth";

const apiGetMock = vi.fn();
const apiPostMock = vi.fn();
const apiPatchMock = vi.fn();
const apiDeleteMock = vi.fn();
const unwrapApiResponseMock = vi.fn();
const unwrapSingleApiResponseMock = vi.fn();
const toUiUserMock = vi.fn();

vi.mock("@/lib/api/client", () => ({
  api: {
    get: (...args: unknown[]) => apiGetMock(...args),
    post: (...args: unknown[]) => apiPostMock(...args),
    patch: (...args: unknown[]) => apiPatchMock(...args),
    delete: (...args: unknown[]) => apiDeleteMock(...args),
  },
}));

vi.mock("@/utils/user-management/userManagementHelper", () => ({
  unwrapApiResponse: (...args: unknown[]) => unwrapApiResponseMock(...args),
  unwrapSingleApiResponse: (...args: unknown[]) =>
    unwrapSingleApiResponseMock(...args),
  toUiUser: (...args: unknown[]) => toUiUserMock(...args),
}));

import { API_ROUTES } from "@/lib/api/routes";
import {
  completeTour,
  createUserByAdmin,
  deleteUser,
  getAllUsersAdmin,
  getUsersSummary,
  resendTempPassword,
  updateUserStatus,
} from "./user.service";

describe("user.service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const createUserPayload: SignupData = {
    firstName: " Ada ",
    lastName: " Lovelace ",
    email: " ada@example.com ",
    password: "",
    role: "ADMIN",
    office: " Main Office ",
    position: " Director ",
  };

  it("gets all users and builds fallback pagination when meta is missing", async () => {
    apiGetMock.mockResolvedValue({ data: {} });
    unwrapApiResponseMock.mockReturnValue([{ id: 1 }, { id: 2 }]);
    toUiUserMock.mockImplementation((user) => ({ id: `ui-${user.id}` }));

    const result = await getAllUsersAdmin(2, 5, "ada");

    expect(apiGetMock).toHaveBeenCalledWith(API_ROUTES.USERS.LIST_ALL_ADMIN, {
      params: { page: 2, limit: 5, search: "ada" },
    });
    expect(unwrapApiResponseMock).toHaveBeenCalled();
    expect(result).toEqual({
      users: [{ id: "ui-1" }, { id: "ui-2" }],
      pagination: {
        page: 2,
        limit: 5,
        itemCount: 2,
        pageCount: 1,
        totalCount: 2,
        hasPreviousPage: true,
        hasNextPage: false,
      },
    });
  });

  it("maps summary data to UI summary fields", async () => {
    apiGetMock.mockResolvedValue({ data: { data: {} } });
    unwrapSingleApiResponseMock.mockReturnValue({
      total_users: 10,
      total_administrators: 3,
      total_evaluators: 7,
      total_evaluations: 25,
    });

    await expect(getUsersSummary()).resolves.toEqual({
      totalUsers: 10,
      adminCount: 3,
      evaluatorCount: 7,
      totalEvaluations: 25,
    });
  });

  it("creates a user with trimmed payload values", async () => {
    apiPostMock.mockResolvedValue({ data: { data: {} } });
    unwrapSingleApiResponseMock.mockReturnValue({ id: 1 });
    toUiUserMock.mockReturnValue({ id: "1", name: "Ada Lovelace" });

    const result = await createUserByAdmin(createUserPayload);

    expect(apiPostMock).toHaveBeenCalledWith(API_ROUTES.USERS.CREATE_NEW, {
      name: "Ada Lovelace",
      email: "ada@example.com",
      role: "ADMIN",
      office: "Main Office",
      position: "Director",
    });
    expect(result).toEqual({ id: "1", name: "Ada Lovelace" });
  });

  it("updates user status and returns the mapped user", async () => {
    apiPatchMock.mockResolvedValue({ data: { data: {} } });
    unwrapSingleApiResponseMock.mockReturnValue({ id: 2 });
    toUiUserMock.mockReturnValue({ id: "2", status: "deactivated" });

    await expect(
      updateUserStatus({ userId: "2", status: "DEACTIVATED" })
    ).resolves.toEqual({ id: "2", status: "deactivated" });

    expect(apiPatchMock).toHaveBeenCalledWith(
      API_ROUTES.USERS.UPDATE_STATUS("2"),
      { status: "DEACTIVATED" }
    );
  });

  it("calls delete, resend password, and complete tour endpoints", async () => {
    apiDeleteMock.mockResolvedValue({});
    apiPatchMock.mockResolvedValue({});

    await deleteUser("3");
    await resendTempPassword("4");
    await completeTour();

    expect(apiDeleteMock).toHaveBeenCalledWith(API_ROUTES.USERS.DELETE("3"));
    expect(apiPatchMock).toHaveBeenNthCalledWith(
      1,
      API_ROUTES.USERS.RESEND_TEMP_PASSWORD("4")
    );
    expect(apiPatchMock).toHaveBeenNthCalledWith(
      2,
      API_ROUTES.USERS.COMPLETE_TOUR
    );
  });

  it("rethrows service errors from the api client", async () => {
    apiDeleteMock.mockRejectedValue(new Error("Network error"));

    await expect(deleteUser("3")).rejects.toThrow("Network error");
  });
});
