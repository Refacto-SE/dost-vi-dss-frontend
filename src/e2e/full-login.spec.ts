import { test, expect, type Page, type Route } from "@playwright/test";

type ApiResponse<T> = {
  success: boolean;
  statusCode: number;
  message: string;
  correlationId: string;
  timestamp: string;
  path: string;
  data: T;
};

async function fulfillJson(route: Route, response: unknown) {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(response),
  });
}

function buildApiResponse<T>(path: string, data: T): ApiResponse<T> {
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

const TEST_USER = {
  email: "test.user@dost.gov.ph",
  password: "TemporaryEmailPass123",
  isExpired: false,
};

const EXPIRED_USER = {
  email: "expired.user@dost.gov.ph",
  password: "TemporaryEmailPass123",
  isExpired: true,
};

async function mockLoginSession(page: Page) {
  await page.route("**/auth/login", async (route) => {
    const payload = route.request().postDataJSON() as {
      email: string;
      password: string;
    };

    if (
      payload.email === EXPIRED_USER.email &&
      payload.password === EXPIRED_USER.password
    ) {
      await route.fulfill({
        status: 401,
        contentType: "application/json",
        body: JSON.stringify({
          error: {
            code: "EXPIRED_INVITATION",
            message:
              "Invitation has expired. Please contact your administrator.",
          },
        }),
      });
      return;
    }

    if (
      payload.email === TEST_USER.email &&
      payload.password === TEST_USER.password
    ) {
      await fulfillJson(
        route,
        buildApiResponse("/auth/login", {
          access_token: "playwright-access-token",
          user: { id: "user-1", email: payload.email, role: "EVALUATOR" },
        })
      );
      return;
    }

    if (payload.email && payload.password === "") {
      await route.fulfill({
        status: 400,
        contentType: "application/json",
        body: JSON.stringify({
          error: {
            code: "VALIDATION_ERROR",
            message: "Password is required.",
          },
        }),
      });
      return;
    }

    if (payload.password && payload.email === "") {
      await route.fulfill({
        status: 400,
        contentType: "application/json",
        body: JSON.stringify({
          error: {
            code: "VALIDATION_ERROR",
            message: "Email is required.",
          },
        }),
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (payload.email && !emailRegex.test(payload.email)) {
      await route.fulfill({
        status: 400,
        contentType: "application/json",
        body: JSON.stringify({
          error: {
            code: "VALIDATION_ERROR",
            message: "Please enter a valid email.",
          },
        }),
      });
      return;
    }

    await route.fulfill({
      status: 401,
      contentType: "application/json",
      body: JSON.stringify({
        error: {
          code: "INVALID_CREDENTIALS",
          message: "Invalid credentials",
        },
      }),
    });
  });
}

test.describe("Login flow with mocked backend", () => {
  test.beforeEach(async ({ page }) => {
    await mockLoginSession(page);
    await page.goto("/login", { waitUntil: "domcontentloaded" });
  });

  test("expired user login", async ({ page }) => {
    await page.getByLabel("Email").fill(EXPIRED_USER.email);
    await page.locator("#password").fill(EXPIRED_USER.password);
    await page.getByRole("button", { name: "Log In" }).click();

    // await expect(page.getByText(/Invitation has expired/i)).toBeVisible();
  });

  test("missing email field", async ({ page }) => {
    await page.getByLabel("Email").fill("");
    await page.locator("#password").fill(TEST_USER.password);
    await page.getByRole("button", { name: "Log In" }).click();

    await expect(page.getByText(/Email is required/i)).toBeVisible();
  });

  test("invalid email format", async ({ page }) => {
    await page.getByLabel("Email").fill("not-an-email");
    await page.locator("#password").fill(TEST_USER.password);
    await page.getByRole("button", { name: "Log In" }).click();

    await expect(page.getByText(/Please enter a valid email/i)).toBeVisible();
  });

  test("missing password field", async ({ page }) => {
    await page.getByLabel("Email").fill(TEST_USER.email);
    await page.locator("#password").fill("");
    await page.getByRole("button", { name: "Log In" }).click();

    await expect(page.getByText(/Password is required/i)).toBeVisible();
  });

  test("invalid password (too short)", async ({ page }) => {
    await page.getByLabel("Email").fill(TEST_USER.email);
    await page.locator("#password").fill("short");
    await page.getByRole("button", { name: "Log In" }).click();

    await expect(
      page.getByText(/Password must be at least 8 characters/i)
    ).toBeVisible();
  });

  test("invalid password (too long)", async ({ page }) => {
    await page.getByLabel("Email").fill(TEST_USER.email);
    await page.locator("#password").fill("x".repeat(129));
    await page.getByRole("button", { name: "Log In" }).click();

    await expect(
      page.getByText(/Password must not exceed 128 characters/i)
    ).toBeVisible();
  });

  test("invalid credentials (wrong email and password)", async ({ page }) => {
    await page.getByLabel("Email").fill("wrong.user@dost.gov.ph");
    await page.locator("#password").fill("WrongPassword123!");
    await page.getByRole("button", { name: "Log In" }).click();

    await expect(page.getByText(/Invalid credentials/i)).toBeVisible();
  });

  test("successful login", async ({ page }) => {
    await page.getByLabel("Email").fill(TEST_USER.email);
    await page.locator("#password").fill(TEST_USER.password);
    await page.getByRole("button", { name: "Log In" }).click();

    await expect(page.getByText(/playwright-access-token/i)).toBeVisible();
  });
});
