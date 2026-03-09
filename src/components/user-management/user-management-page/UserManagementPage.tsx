"use client";
import { UserList } from "@/components/user-management/user-list";
import { UserStatsCards } from "@/components/user-management/user-stats";
import { AddUserDialog } from "@/components/ui/";
import { UserManagementTour } from "@/components/user-management/user-management-tour";
import { useUserManagementPage } from "@/hooks/user-management";
import { useOnboardingTour } from "@/hooks/useOnboardingTour";
import { getErrorMessage } from "@/lib/errors";
import { SignupData } from "@/types/auth/auth.types";
import {
  useCreateUser,
  useDeleteUser,
  usePersistedPageParam,
  useUpdateUserStatus,
  useUsers,
  useUserSummary,
} from "@/hooks/user-management";
import {
  INITIAL_USER_FORM_STATE,
  USER_MANAGEMENT_MESSAGES,
} from "@/constant/user-management";
import {
  isPasswordValid,
  calculateUsersSummary,
} from "@/utils/user-management";
import {
  UserRoleFilter,
  UserStatusFilter,
  UserSortOption,
} from "@/types/user-management/user.type";

export function UserManagement() {
  const { shouldShowTour, markPageTourDone } = useOnboardingTour();
  const showTour = shouldShowTour("user-management");
  const [searchQuery, setSearchQuery] = useState("");
  const { currentPage, handlePageChange } = usePersistedPageParam("page");
  const [selectedRole, setSelectedRole] = useState<UserRoleFilter>("all");
  const [selectedStatus, setSelectedStatus] = useState<UserStatusFilter>("all");
  const [selectedSort, setSelectedSort] = useState<UserSortOption>("name-asc");
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [pendingVerificationUserIds, setPendingVerificationUserIds] = useState<
    string[]
  >([]);
  const [loadingUserIds, setLoadingUserIds] = useState<Set<string>>(new Set());
  const [newUser, setNewUser] = useState<SignupData>(INITIAL_USER_FORM_STATE);

  const ITEMS_PER_PAGE = 5;

  const {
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
    paginatedUsers,
    effectiveSummary,
    serverPagination,
    usersLoading,
    summaryLoading,
    isCreatingUser,
    handleAddUser,
    handleToggleStatus,
    handleDeleteUser,
    handleResendTempPassword,
  } = useUserManagementPage();

  const handleTourComplete = () => {
    markPageTourDone("user-management");
    data: usersData,
    error: usersError,
    isLoading: usersLoading,
  } = useUsers(currentPage, ITEMS_PER_PAGE, searchQuery);
  const { data: summary, isLoading: summaryLoading } = useUserSummary();
  const createUserMutation = useCreateUser();
  const updateUserStatusMutation = useUpdateUserStatus();
  const deleteUserMutation = useDeleteUser();

  useEffect(() => {
    if (usersError) {
      toast.error(getErrorMessage(usersError));
    }
  }, [usersError]);

  const users = useMemo(() => usersData?.users ?? [], [usersData?.users]);

  const toTimestamp = (value?: string | null) => {
    if (!value) return Number.NaN;

    const normalized = value.includes(" ") ? value.replace(" ", "T") : value;
    return new Date(normalized).getTime();
  };

  const filteredAndSortedUsers = useMemo(() => {
    const filteredUsers = users.filter((user) => {
      const matchesRole = selectedRole === "all" || user.role === selectedRole;
      const matchesStatus =
        selectedStatus === "all" || user.status === selectedStatus;

      return matchesRole && matchesStatus;
    });

    const usersWithIndex = filteredUsers.map((user, index) => ({
      user,
      index,
    }));

    return [...usersWithIndex]
      .sort((left, right) => {
        const leftCreated = toTimestamp(left.user.created_at);
        const rightCreated = toTimestamp(right.user.created_at);
        const leftHasCreated = Number.isFinite(leftCreated) && leftCreated > 0;
        const rightHasCreated =
          Number.isFinite(rightCreated) && rightCreated > 0;

        const compareByDate = (direction: "asc" | "desc") => {
          if (leftHasCreated && rightHasCreated) {
            return direction === "asc"
              ? leftCreated - rightCreated
              : rightCreated - leftCreated;
          }

          if (leftHasCreated !== rightHasCreated) {
            return leftHasCreated ? -1 : 1;
          }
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
          case "name-asc":
          default:
            return left.user.name.localeCompare(right.user.name);
        }
      })
      .map(({ user }) => user);
  }, [users, selectedRole, selectedSort, selectedStatus]);

  const fallbackSummary = useMemo(() => calculateUsersSummary(users), [users]);

  const effectiveSummary = summary ?? fallbackSummary;

  const handleAddUser = async () => {
    if (
      !newUser.firstName ||
      !newUser.lastName ||
      !newUser.email ||
      !newUser.password
    ) {
      toast.error(USER_MANAGEMENT_MESSAGES.MISSING_REQUIRED_FIELDS);
      return;
    }

    if (!isPasswordValid(newUser.password)) {
      toast.error(USER_MANAGEMENT_MESSAGES.INVALID_PASSWORD);
      return;
    }

    try {
      const createdUser = await createUserMutation.mutateAsync(newUser);
      setPendingVerificationUserIds((previous) =>
        previous.includes(createdUser.id)
          ? previous
          : [...previous, createdUser.id]
      );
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
      setPendingVerificationUserIds((previous) =>
        previous.filter((id) => id !== userId)
      );
      if (user) {
        toast.success(USER_MANAGEMENT_MESSAGES.DELETE_USER_SUCCESS(user.name));
      }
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

  // Use the pagination data returned directly from the backend
  const serverPagination = useMemo(() => {
    return (
      usersData?.pagination || {
        page: currentPage,
        limit: ITEMS_PER_PAGE,
        itemCount: 0,
        pageCount: 1,
        totalCount: 0,
        hasPreviousPage: false,
        hasNextPage: false,
      }
    );
  }, [usersData?.pagination, currentPage, ITEMS_PER_PAGE]);

  // The users are already paginated by the API, so we just use the filtered/sorted result
  const paginatedUsers = filteredAndSortedUsers;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between mt-7">
        <div>
          <h1 className="text-3xl font-bold text-primary">User Management</h1>
          <h1 className="text-3xl font-bold text-primary">User Management</h1>
          <p className="text-muted-foreground">
            Manage system users and permissions
          </p>
        </div>
        <AddUserDialog
          open={isAddUserOpen}
          onOpenChange={setIsAddUserOpen}
          newUser={newUser}
          setNewUser={setNewUser}
          onAddUser={handleAddUser}
          isSubmitting={isCreatingUser}
        />
      </div>

      <UserStatsCards
        totalUsers={effectiveSummary.totalUsers}
        adminCount={effectiveSummary.adminCount}
        evaluatorCount={effectiveSummary.evaluatorCount}
        totalEvaluations={effectiveSummary.totalEvaluations}
        isLoading={summaryLoading}
      />

      <UserList
        users={paginatedUsers}
        onResendTempPassword={handleResendTempPassword}
        users={paginatedUsers}
        pendingVerificationUserIds={pendingVerificationUserIds}
        loadingUserIds={loadingUserIds}
        searchQuery={searchQuery}
        onSearchQueryChange={(query) => {
          setSearchQuery(query);
          handlePageChange(1);
          handlePageChange(1); // Reset to first page on search
        }}
        onToggleStatus={handleToggleStatus}
        onDelete={handleDeleteUser}
        currentPage={currentPage}
        onPageChange={handlePageChange}
        pagination={serverPagination}
        onPageChange={handlePageChange}
        pagination={serverPagination}
        isLoading={usersLoading}
        selectedRole={selectedRole}
        onRoleChange={(role) => {
          setSelectedRole(role);
          handlePageChange(1);
        }}
        selectedStatus={selectedStatus}
        onStatusChange={(status) => {
          setSelectedStatus(status);
          handlePageChange(1);
        }}
        selectedSort={selectedSort}
        onSortChange={setSelectedSort}
      />

      {showTour && <UserManagementTour onComplete={handleTourComplete} />}
        selectedRole={selectedRole}
        onRoleChange={(role) => {
          setSelectedRole(role);
          handlePageChange(1);
        }}
        selectedStatus={selectedStatus}
        onStatusChange={(status) => {
          setSelectedStatus(status);
          handlePageChange(1);
        }}
        selectedSort={selectedSort}
        onSortChange={setSelectedSort}
      />
    </div>
  );
}
