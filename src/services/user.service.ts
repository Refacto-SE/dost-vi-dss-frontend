import { api } from "@/lib/api/client";
import { API_ROUTES } from "@/lib/api/routes";
import type { SignupData } from "@/types/auth";
import type {
  User,
  CreateUser,
  SummaryEnvelope,
  UsersSummary,
  UpdateUserStatusPayload,
  UsersResponse,
} from "@/types/user-management";
import {
  unwrapApiResponse,
  unwrapSingleApiResponse,
  toUiUser,
} from "@/utils/user-management/userManagementHelper";

// API Functions
export async function getAllUsersAdmin(
  page: number = 1,
  limit: number = 5,
  search?: string
): Promise<UsersResponse> {
  const response = await api.get(API_ROUTES.USERS.LIST_ALL_ADMIN, {
    params: {
      page,
      limit,
      ...(search && { search }),
    },
  });
  const users = unwrapApiResponse<CreateUser>(
    response.data,
    API_ROUTES.USERS.LIST_ALL_ADMIN
  );
  const meta = response.data?.meta || {
    page,
    limit,
    itemCount: users.length,
    pageCount: 1,
    totalCount: users.length,
    hasPreviousPage: page > 1,
    hasNextPage: false,
  };
  return {
    users: users.map(toUiUser),
    pagination: meta,
  };
}

export async function getUsersSummary(): Promise<UsersSummary> {
  const response = await api.get(API_ROUTES.USERS.SUMMARY);
  const summary = unwrapSingleApiResponse<SummaryEnvelope>(response.data);
  return {
    totalUsers: summary.total_users ?? 0,
    adminCount: summary.total_administrators ?? 0,
    evaluatorCount: summary.total_evaluators ?? 0,
    totalEvaluations: summary.total_evaluations ?? 0,
  };
}

export async function createUserByAdmin(payload: SignupData): Promise<User> {
  const name = [payload.firstName?.trim(), payload.lastName?.trim()]
    .filter(Boolean)
    .join(" ");

  const response = await api.post(API_ROUTES.USERS.CREATE_NEW, {
    name,
    email: payload.email.trim(),
    role: payload.role,
    ...(payload.office?.trim() ? { office: payload.office.trim() } : {}),
    ...(payload.position?.trim() ? { position: payload.position.trim() } : {}),
  });
  const user = unwrapSingleApiResponse<CreateUser>(response.data);
  return toUiUser(user);
}

export async function updateUserStatus({
  userId,
  status,
}: UpdateUserStatusPayload): Promise<User> {
  const response = await api.patch(API_ROUTES.USERS.UPDATE_STATUS(userId), {
    status,
  });
  const user = unwrapSingleApiResponse<CreateUser>(response.data);
  return toUiUser(user);
}

export async function deleteUser(userId: string): Promise<void> {
  await api.delete(API_ROUTES.USERS.DELETE(userId));
}

export async function resendTempPassword(userId: string): Promise<void> {
  await api.patch(API_ROUTES.USERS.RESEND_TEMP_PASSWORD(userId));
}

export async function adminResetPassword(userId: string): Promise<void> {
  await api.patch(API_ROUTES.USERS.ADMIN_RESET_PASSWORD(userId));
}

export async function completeTour(): Promise<void> {
  await api.patch(API_ROUTES.USERS.COMPLETE_TOUR);
}
