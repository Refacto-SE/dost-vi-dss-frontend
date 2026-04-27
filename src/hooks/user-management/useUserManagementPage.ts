import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { getErrorMessage } from "@/lib/errors";
import { SignupData } from "@/types/auth/auth.types";
import {
  useCreateUser,
  useDeleteUser,
  usePersistedPageParam,
  useUpdateUserStatus,
  useUsers,
  useUserSummary,
  useResendTempPassword,
  useAdminResetPassword,
} from "@/hooks/user-management";
import {
  INITIAL_USER_FORM_STATE,
  USER_MANAGEMENT_MESSAGES,
} from "@/constant/user-management";
import { calculateUsersSummary } from "@/utils/user-management";
import {
  UserRoleFilter,
  UserStatusFilter,
  UserSortOption,
} from "@/types/user-management/user.type";

const ITEMS_PER_PAGE = 5;

function toTimestamp(value?: string | null) {
  if (!value) return Number.NaN;
  const normalized = value.includes(" ") ? value.replace(" ", "T") : value;
  return new Date(normalized).getTime();
}

export function useUserManagementPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const { currentPage, handlePageChange } = usePersistedPageParam("page");
  const [selectedRole, setSelectedRole] = useState<UserRoleFilter>("all");
  const [selectedStatus, setSelectedStatus] = useState<UserStatusFilter>("all");
  const [selectedSort, setSelectedSort] = useState<UserSortOption>("name-asc");
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [loadingUserIds, setLoadingUserIds] = useState<Set<string>>(new Set());
  const [newUser, setNewUser] = useState<SignupData>(INITIAL_USER_FORM_STATE);

  const {
    data: usersData,
    error: usersError,
    isLoading: usersLoading,
  } = useUsers(currentPage, ITEMS_PER_PAGE, searchQuery);
  const { data: summary, isLoading: summaryLoading } = useUserSummary();
  const createUserMutation = useCreateUser();
  const updateUserStatusMutation = useUpdateUserStatus();
  const deleteUserMutation = useDeleteUser();

  useEffect(() => {
    if (usersError) toast.error(getErrorMessage(usersError));
  }, [usersError]);

  const users = useMemo(() => usersData?.users ?? [], [usersData?.users]);

  const filteredAndSortedUsers = useMemo(() => {
    const filtered = users.filter((user) => {
      const matchesRole = selectedRole === "all" || user.role === selectedRole;
      const matchesStatus =
        selectedStatus === "all" || user.status === selectedStatus;
      return matchesRole && matchesStatus;
    });

    return filtered
      .map((user, index) => ({ user, index }))
      .sort((left, right) => {
        const leftCreated = toTimestamp(left.user.created_at);
        const rightCreated = toTimestamp(right.user.created_at);
        const leftHasCreated = Number.isFinite(leftCreated) && leftCreated > 0;
        const rightHasCreated =
          Number.isFinite(rightCreated) && rightCreated > 0;

        const compareByDate = (direction: "asc" | "desc") => {
          if (leftHasCreated && rightHasCreated)
            return direction === "asc"
              ? leftCreated - rightCreated
              : rightCreated - leftCreated;
          if (leftHasCreated !== rightHasCreated)
            return leftHasCreated ? -1 : 1;
          return direction === "asc"
            ? left.index - right.index
            : right.index - left.index;
        };

        switch (selectedSort) {
          case "name-desc":
            return right.user.name.localeCompare(left.user.name);
          case "created-desc":
            return compareByDate("desc");
          case "created-asc":
            return compareByDate("asc");
          case "evaluations-desc":
            return right.user.evaluations - left.user.evaluations;
          case "evaluations-asc":
            return left.user.evaluations - right.user.evaluations;
          default:
            return left.user.name.localeCompare(right.user.name);
        }
      })
      .map(({ user }) => user);
  }, [users, selectedRole, selectedSort, selectedStatus]);

  const effectiveSummary = useMemo(
    () => summary ?? calculateUsersSummary(users),
    [summary, users]
  );

  const serverPagination = useMemo(
    () =>
      usersData?.pagination ?? {
        page: currentPage,
        limit: ITEMS_PER_PAGE,
        itemCount: 0,
        pageCount: 1,
        totalCount: 0,
        hasPreviousPage: false,
        hasNextPage: false,
      },
    [usersData?.pagination, currentPage]
  );

  const handleAddUser = async () => {
    if (createUserMutation.isPending) return;

    if (
      !newUser.firstName?.trim() ||
      !newUser.lastName?.trim() ||
      !newUser.email?.trim() ||
      !newUser.office?.trim() ||
      !newUser.role?.trim() ||
      !newUser.position?.trim()
    ) {
      toast.error(USER_MANAGEMENT_MESSAGES.MISSING_REQUIRED_FIELDS);
      return;
    }
    try {
      const createdUser = await createUserMutation.mutateAsync(newUser);
      setNewUser(INITIAL_USER_FORM_STATE);
      setIsAddUserOpen(false);
      toast.success(
        USER_MANAGEMENT_MESSAGES.ADD_USER_SUCCESS(createdUser.name)
      );
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  const handleToggleStatus = async (userId: string) => {
    const user = users.find((u) => u.id === userId);
    if (!user) return;
    if (user.status !== "active" && user.status !== "deactivated") return;
    setLoadingUserIds((prev) => new Set(prev).add(userId));
    try {
      const nextStatus = user.status === "active" ? "DEACTIVATED" : "ACTIVE";
      await updateUserStatusMutation.mutateAsync({
        userId,
        status: nextStatus,
      });
      toast.success(USER_MANAGEMENT_MESSAGES.UPDATE_STATUS_SUCCESS(user.name));
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setLoadingUserIds((prev) => {
        const updated = new Set(prev);
        updated.delete(userId);
        return updated;
      });
    }
  };

  const handleDeleteUser = async (userId: string) => {
    const user = users.find((u) => u.id === userId);
    setLoadingUserIds((prev) => new Set(prev).add(userId));
    try {
      await deleteUserMutation.mutateAsync(userId);
      if (user)
        toast.success(USER_MANAGEMENT_MESSAGES.DELETE_USER_SUCCESS(user.name));
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setLoadingUserIds((prev) => {
        const updated = new Set(prev);
        updated.delete(userId);
        return updated;
      });
    }
  };

  const resendTempPasswordMutation = useResendTempPassword();

  const handleResendTempPassword = async (userId: string) => {
    const user = users.find((u) => u.id === userId);
    if (!user) return;
    if (user.status !== "unverified") {
      toast.error(USER_MANAGEMENT_MESSAGES.RESEND_TEMP_PASSWORD_INVALID_STATUS);
      return;
    }
    setLoadingUserIds((prev) => new Set(prev).add(userId));
    try {
      await resendTempPasswordMutation.mutateAsync(userId);
      toast.success(USER_MANAGEMENT_MESSAGES.RESEND_TEMP_PASSWORD_SUCCESS);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setLoadingUserIds((prev) => {
        const next = new Set(prev);
        next.delete(userId);
        return next;
      });
    }
  };

  const adminResetPasswordMutation = useAdminResetPassword();

  const handleAdminResetPassword = async (userId: string) => {
    const user = users.find((u) => u.id === userId);
    if (!user) return;
    if (user.status !== "active" && user.status !== "deactivated") {
      toast.error(USER_MANAGEMENT_MESSAGES.ADMIN_RESET_PASSWORD_INVALID_STATUS);
      return;
    }
    setLoadingUserIds((prev) => new Set(prev).add(userId));
    try {
      await adminResetPasswordMutation.mutateAsync(userId);
      toast.success(USER_MANAGEMENT_MESSAGES.ADMIN_RESET_PASSWORD_SUCCESS);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setLoadingUserIds((prev) => {
        const next = new Set(prev);
        next.delete(userId);
        return next;
      });
    }
  };

  return {
    searchQuery,
    setSearchQuery,
    currentPage,
    handlePageChange,
    selectedRole,
    setSelectedRole,
    selectedStatus,
    setSelectedStatus,
    selectedSort,
    setSelectedSort,
    isAddUserOpen,
    setIsAddUserOpen,
    loadingUserIds,
    newUser,
    setNewUser,
    paginatedUsers: filteredAndSortedUsers,
    effectiveSummary,
    serverPagination,
    usersLoading,
    summaryLoading,
    isCreatingUser: createUserMutation.isPending,
    handleAddUser,
    handleToggleStatus,
    handleDeleteUser,
    handleResendTempPassword,
    handleAdminResetPassword,
  };
}
