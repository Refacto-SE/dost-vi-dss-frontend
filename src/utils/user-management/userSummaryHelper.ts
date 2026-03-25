import type { User, UsersSummary } from "@/types/user-management";

export function calculateUsersSummary(users: User[]): UsersSummary {
  return {
    totalUsers: users.length,
    adminCount: users.filter((u) => u.role === "admin").length,
    evaluatorCount: users.filter((u) => u.role === "evaluator").length,
    totalEvaluations: users.reduce((sum, user) => sum + user.evaluations, 0),
  };
}
