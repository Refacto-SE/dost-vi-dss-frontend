import { test, expect, Page, Route } from "@playwright/test";

export const TEST_USER = {
  email: "evaluator@dost.gov.ph",
  password: "EvaluatorPass123!",
};

export const ADMIN_USER = {
  email: "admin@dost.gov.ph",
  password: "AdminPass123!",
};

export const EVALUATOR_USER = {
  email: "evaluator@dost.gov.ph",
  password: "EvaluatorPass123!",
};

export async function mockLoginSession(page: Page) {
  await page.route("**/auth/refresh", async (route) => {
    await fulfillJson(
      route,
      buildApiResponse("/auth/refresh", {
        access_token: "playwright-access-token",
        password_change_required: false,
      })
    );
  });

  await page.route("**/auth/login", async (route) => {
    const payload = route.request().postDataJSON() as {
      email: string;
      password: string;
    };

    if (
      payload.email === ADMIN_USER.email &&
      payload.password === ADMIN_USER.password
    ) {
      await fulfillJson(
        route,
        buildApiResponse("/auth/login", {
          access_token: "playwright-access-token",
          user: { id: "admin-1", email: ADMIN_USER.email, role: "ADMIN" },
        })
      );
      return;
    }

    if (
      payload.email === EVALUATOR_USER.email &&
      payload.password === EVALUATOR_USER.password
    ) {
      await fulfillJson(
        route,
        buildApiResponse("/auth/login", {
          access_token: "playwright-access-token",
          user: {
            id: "eval-1",
            email: EVALUATOR_USER.email,
            role: "EVALUATOR",
          },
        })
      );
      return;
    }

    await route.fulfill({
      status: 401,
      contentType: "application/json",
      body: JSON.stringify({
        error: { code: "INVALID_CREDENTIALS", message: "Invalid credentials" },
      }),
    });
  });

  await page.route("**/auth/profile", async (route) => {
    await fulfillJson(
      route,
      buildApiResponse("/auth/profile", {
        id: "eval-1",
        email: TEST_USER.email,
        role: "EVALUATOR",
        name: "Test Evaluator",
        status: "ACTIVE",
        office: "Regional Office",
        position: "Project Officer",
        is_first_login: false,
      })
    );
  });
}

function buildApiResponse<T>(path: string, data: T) {
  return {
    success: true,
    statusCode: 200,
    message: "OK",
    correlationId: "playwright-correlation-id",
    timestamp: new Date().toISOString(),
    path,
    data,
  };
}

async function fulfillJson(route: Route, response: unknown) {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(response),
  });
}

test("Login End-to-End", async ({ page }) => {
  await mockLoginSession(page);
  await page.goto("/login", { waitUntil: "domcontentloaded" });

  //Invalid
  await page.getByLabel("Email").fill("wrong.user@dost.gov.ph");
  await page.locator("#password").fill("WrongPassword123!");
  await page.getByRole("button", { name: "Log In" }).click();
  await expect(page.getByText(/Invalid credentials/i)).toBeVisible();

  await page.goto("/login");

  //Successful
  await page.getByLabel("Email").fill(TEST_USER.email);
  await page.locator("#password").fill(TEST_USER.password);
  await page.getByRole("button", { name: "Log In" }).click();
  await expect(page).toHaveURL(/\/dashboard/);
  await expect(page.getByText(/playwright-access-token/i)).toBeVisible();
  await expect(page.getByText(/Evaluator Dashboard/i)).toBeVisible();

  await page.goto("/login");

  //Admin Login
  await page.getByLabel("Email").fill(ADMIN_USER.email);
  await page.locator("#password").fill(ADMIN_USER.password);
  await page.getByRole("button", { name: "Log In" }).click();
  await expect(page).toHaveURL(/\/dashboard/);
  await expect(page.getByText(/Admin Dashboard/i)).toBeVisible();
  await expect(page.getByText(/User Management/i)).toBeVisible();
  await expect(page.getByText(/Evaluator Dashboard/i)).toBeVisible();

  await page.goto("/login");

  //Evaluator Login
  await page.getByLabel("Email").fill(EVALUATOR_USER.email);
  await page.locator("#password").fill(EVALUATOR_USER.password);
  await page.getByRole("button", { name: "Log In" }).click();
  await expect(page).toHaveURL(/\/dashboard/);
  await expect(page.getByText(/Evaluator Dashboard/i)).toBeVisible();
  await expect(page.getByText(/Admin Dashboard/i)).toHaveCount(0);
  await expect(page.getByText(/User Management/i)).toHaveCount(0);
});
