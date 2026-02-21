import type { User, UsersSummary } from "@/types/user-management";

/**
 * Calculate fallback user summary statistics when API summary is not available
 * @param users - Array of users
 * @returns UsersSummary object with calculated statistics
 */
export function calculateUsersSummary(users: User[]): UsersSummary {
  return {
    totalUsers: users.length,
    activeUsers: users.filter((u) => u.status === "active").length,
    adminCount: users.filter((u) => u.role === "admin").length,
    evaluatorCount: users.filter((u) => u.role === "evaluator").length,
    totalEvaluations: users.reduce((sum, user) => sum + user.evaluations, 0),
  };
}
