import { expect, test, type Page, type Route } from "@playwright/test";

type ApiResponse<T, M = Record<string, unknown>> = {
  success: boolean;
  statusCode: number;
  message: string;
  correlationId: string;
  timestamp: string;
  path: string;
  data: T;
  meta?: M;
};

type ApiUser = {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "EVALUATOR";
  status: "ACTIVE" | "PENDING_VERIFICATION";
  office: string;
  position: string;
  evaluation_count: number;
  created_at: string;
};

test.describe("User management add new user flow", () => {
  test("submits the add-user form and shows a pending verification badge", async ({
    page,
  }) => {
    const existingUsers: ApiUser[] = [
      {
        id: "evaluator-1",
        name: "Nel Tuden",
        email: "nel.test@dost.gov.ph",
        role: "EVALUATOR",
        status: "ACTIVE",
        office: "Regional Office VI",
        position: "Regional Director",
        evaluation_count: 3,
        created_at: "2026-04-10T08:00:00.000Z",
      },
    ];

    await mockAdminSession(page, existingUsers);

    await page.goto("/user-management", { waitUntil: "domcontentloaded" });

    await expect(
      page.getByRole("heading", { name: "User Management" })
    ).toBeVisible({ timeout: 30_000 });

    await page.getByRole("button", { name: /add new user/i }).click();

    await expect(page.getByText("Step 1 of 2")).toBeVisible();
    await page.getByLabel("First Name *").fill("Elmor");
    await page.getByLabel("Last Name *").fill("Cortez");
    await page.getByLabel("Email Address *").fill("elmor.cortez@dost.gov.ph");

    await page.getByRole("button", { name: /next step/i }).click();

    await expect(
      page.getByRole("heading", { name: "Office & Role" })
    ).toBeVisible();
    await page.getByLabel("Office / Department *").fill("Regional Office");
    await page.getByLabel("Position *").fill("Project Officer");

    await page.getByRole("button", { name: /complete registration/i }).click();

    // After create, the list refetches (`usersLoading` shows skeletons without `data-tour`).
    // Wait for the new row before scoping to the tour card.
    await expect(page.getByText("Elmor Cortez").first()).toBeVisible({
      timeout: 45_000,
    });

    const newUserCard = page
      .locator('[data-tour="user-card"]')
      .filter({ hasText: "Elmor Cortez" });

    await expect(newUserCard).toBeVisible({ timeout: 15_000 });
    await expect(newUserCard).toContainText("elmor.cortez@dost.gov.ph");
    await expect(newUserCard).toContainText("pending verification");
    await expect(
      page.getByText("User Elmor Cortez added successfully")
    ).toBeVisible({ timeout: 25_000 });
  });
});

async function mockAdminSession(page: Page, users: ApiUser[]) {
  await page.route("**/auth/refresh", async (route) => {
    await fulfillJson(
      route,
      buildApiResponse("/auth/refresh", {
        access_token: "playwright-access-token",
        password_change_required: false,
      })
    );
  });

  await page.route("**/auth/profile", async (route) => {
    await fulfillJson(
      route,
      buildApiResponse("/auth/profile", {
        id: "admin-1",
        email: "admin@dost.gov.ph",
        role: "ADMIN",
        name: "Test Admin",
        status: "ACTIVE",
        office: "Central Office",
        position: "Administrator",
        is_first_login: false,
      })
    );
  });

  await page.route("**/users/summary", async (route) => {
    await fulfillJson(
      route,
      buildApiResponse("/users/summary", buildSummary(users))
    );
  });

  await page.route("**/users/all*", async (route) => {
    const url = new URL(route.request().url());
    const pageNumber = Number(url.searchParams.get("page") ?? "1");
    const limit = Number(url.searchParams.get("limit") ?? "5");
    const search = (url.searchParams.get("search") ?? "").toLowerCase();

    const filteredUsers = users.filter((user) =>
      [user.name, user.email, user.office, user.position]
        .join(" ")
        .toLowerCase()
        .includes(search)
    );

    const start = (pageNumber - 1) * limit;
    const data = filteredUsers.slice(start, start + limit);

    await fulfillJson(
      route,
      buildApiResponse("/users/all", data, {
        page: pageNumber,
        limit,
        itemCount: data.length,
        pageCount: Math.max(1, Math.ceil(filteredUsers.length / limit)),
        totalCount: filteredUsers.length,
        hasPreviousPage: pageNumber > 1,
        hasNextPage: start + limit < filteredUsers.length,
      })
    );
  });

  await page.route("**/users/new", async (route) => {
    const payload = route.request().postDataJSON() as {
      name: string;
      email: string;
      role: "ADMIN" | "EVALUATOR";
      office: string;
      position: string;
    };

    const createdUser: ApiUser = {
      id: "new-user-1",
      name: payload.name,
      email: payload.email,
      role: payload.role,
      status: "PENDING_VERIFICATION",
      office: payload.office,
      position: payload.position,
      evaluation_count: 0,
      created_at: "2026-04-14T09:30:00.000Z",
    };

    users.push(createdUser);

    await fulfillJson(route, buildApiResponse("/users/new", createdUser));

    expect(payload).toMatchObject({
      name: "Elmor Cortez",
      email: "elmor.cortez@dost.gov.ph",
      role: "EVALUATOR",
      office: "Regional Office",
      position: "Project Officer",
    });
  });
}

function buildSummary(users: ApiUser[]) {
  return {
    total_users: users.length,
    total_administrators: users.filter((user) => user.role === "ADMIN").length,
    total_evaluators: users.filter((user) => user.role === "EVALUATOR").length,
    total_evaluations: users.reduce(
      (total, user) => total + user.evaluation_count,
      0
    ),
  };
}

function buildApiResponse<T, M = Record<string, unknown>>(
  path: string,
  data: T,
  meta?: M
): ApiResponse<T, M> {
  return {
    success: true,
    statusCode: 200,
    message: "OK",
    correlationId: "playwright-correlation-id",
    timestamp: "2026-04-14T09:30:00.000Z",
    path,
    data,
    ...(meta ? { meta } : {}),
  };
}

async function fulfillJson(route: Route, response: unknown) {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(response),
  });
}
