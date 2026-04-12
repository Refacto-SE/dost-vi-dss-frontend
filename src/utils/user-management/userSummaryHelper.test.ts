import { describe, expect, it } from "vitest";

import { calculateUsersSummary } from "./userSummaryHelper";

describe("userSummaryHelper", () => {
  it("calculates totals for users, roles, and evaluations", () => {
    expect(
      calculateUsersSummary([
        {
          id: "1",
          name: "Ada",
          email: "ada@example.com",
          role: "admin",
          status: "active",
          evaluations: 4,
        },
        {
          id: "2",
          name: "Grace",
          email: "grace@example.com",
          role: "evaluator",
          status: "deactivated",
          evaluations: 7,
        },
      ])
    ).toEqual({
      totalUsers: 2,
      adminCount: 1,
      evaluatorCount: 1,
      totalEvaluations: 11,
    });
  });

  it("returns zero totals for an empty list", () => {
    expect(calculateUsersSummary([])).toEqual({
      totalUsers: 0,
      adminCount: 0,
      evaluatorCount: 0,
      totalEvaluations: 0,
    });
  });
});
