export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "evaluator";
  status: "active" | "deactivated";
  evaluations: number;
  created_at?: string | null;
  office?: string;
  position?: string;
}

// Backend API types
export type UserRole = "ADMIN" | "EVALUATOR";
export type UserStatus = "ACTIVE" | "DEACTIVATED";

export interface CreateUser {
  id: string | number;
  email: string;
  role: UserRole | string;
  status: UserStatus | string;
  name?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  office?: string | null;
  department?: string | null;
  position?: string | null;
  evaluations?: number | null;
  evaluationsCount?: number | null;
  evaluation_count?: number | null;
  created_at?: string | null;
}

export interface SummaryEnvelope {
  total_users?: number;
  total_administrators?: number;
  total_evaluators?: number;
  total_evaluations?: number;
}

export interface UsersSummary {
  totalUsers: number;
  adminCount: number;
  evaluatorCount: number;
  totalEvaluations: number;
}

export interface UpdateUserStatusPayload {
  userId: string;
  status: UserStatus;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  itemCount: number;
  pageCount: number;
  totalCount: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export interface UsersResponse {
  users: User[];
  pagination: PaginationMeta;
}

export type UserSortOption =
  | "name-asc"
  | "name-desc"
  | "created-desc"
  | "created-asc"
  | "evaluations-desc"
  | "evaluations-asc";

export type UserRoleFilter = "all" | "admin" | "evaluator";

export type UserStatusFilter = "all" | "active" | "deactivated";
