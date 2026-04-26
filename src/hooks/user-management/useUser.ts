"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createUserByAdmin,
  deleteUser,
  getAllUsersAdmin,
  getUsersSummary,
  resendTempPassword,
  adminResetPassword,
  updateUserStatus,
} from "@/services/user.service";

// Query keys
export const userKeys = {
  all: ["users"] as const,
  lists: () => [...userKeys.all, "list"] as const,
  list: (page?: number, limit?: number, search?: string) =>
    [...userKeys.lists(), page, limit, search] as const,
  summaries: () => [...userKeys.all, "summary"] as const,
  summary: () => [...userKeys.summaries()] as const,
};

// Fetch all users
export function useUsers(page: number = 1, limit: number = 5, search?: string) {
  return useQuery({
    queryKey: userKeys.list(page, limit, search),
    queryFn: () => getAllUsersAdmin(page, limit, search),
  });
}

// Fetch users summary
export function useUserSummary() {
  return useQuery({
    queryKey: userKeys.summary(),
    queryFn: getUsersSummary,
  });
}

// Create user
export function useCreateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createUserByAdmin,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: userKeys.all }),
        queryClient.invalidateQueries({ queryKey: userKeys.summaries() }),
      ]);
    },
  });
}

// Delete user
export function useDeleteUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteUser,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: userKeys.all }),
        queryClient.invalidateQueries({ queryKey: userKeys.summaries() }),
      ]);
    },
  });
}

// Update user status
export function useUpdateUserStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateUserStatus,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: userKeys.all }),
        queryClient.invalidateQueries({ queryKey: userKeys.summaries() }),
      ]);
    },
  });
}

export function useResendTempPassword() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: resendTempPassword,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: userKeys.all }),
        queryClient.invalidateQueries({ queryKey: userKeys.summaries() }),
      ]);
    },
  });
}

export function useAdminResetPassword() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: adminResetPassword,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: userKeys.all });
    },
  });
}
