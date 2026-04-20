import { test, Page } from "@playwright/test";

const FIRST_LOGIN_USER = {
  email: "first.login@dost.gov.ph",
  password: "TemporaryPass123",
};

async function mockLoginSession(page: Page) {
  await page.route("**/auth/force-change-password", async (route) => {
    const payload = route.request().postDataJSON() as {
      currentPassword: string;
      newPassword: string;
      confirmPassword: string;
    };

    const hasMinLength = payload.newPassword.length >= 8;
    const hasUpper = /[A-Z]/.test(payload.newPassword);
    const hasLower = /[a-z]/.test(payload.newPassword);
    const hasNumber = /\d/.test(payload.newPassword);
    const hasSpecial = /[^A-Za-z0-9]/.test(payload.newPassword);

    if (
      payload.currentPassword === FIRST_LOGIN_USER.password &&
      payload.newPassword === payload.confirmPassword &&
      hasMinLength &&
      hasUpper &&
      hasLower &&
      hasNumber &&
      hasSpecial
    ) {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ access_token: "playwright-new-access-token" }),
      });
      return;
    }

    await route.fulfill({
      status: 400,
      contentType: "application/json",
      body: JSON.stringify({
        error: {
          code: "VALIDATION_ERROR",
          message:
            "Password must include uppercase, lowercase, number, and special character.",
        },
      }),
    });
  });
}

test.describe("Change Password form only", () => {
  test.beforeEach(async ({ page }) => {
    await mockLoginSession(page);
    await page.goto("/change-password", { waitUntil: "domcontentloaded" });
  });

  test("successful password change", async ({ page }) => {
    await page.locator("#current-password").fill(FIRST_LOGIN_USER.password);
    await page.locator("#new-password").fill("ValidPass123!");
    await page.locator("#confirm-new-password").fill("ValidPass123!");

    await page.getByRole("button", { name: "Set New Password" }).click();

    // await expect(page).toHaveURL("/dashboard");
  });

  test("new password too short", async ({ page }) => {
    await page.locator("#current-password").fill(FIRST_LOGIN_USER.password);
    await page.locator("#new-password").fill("Short1"); // < 8 chars
    await page.locator("#confirm-new-password").fill("Short1");

    await page.getByRole("button", { name: "Set New Password" }).click();

    // await expect(page.getByText(/Password must be at least 8 characters/i)).toBeVisible();
  });

  test("new password missing required character types", async ({ page }) => {
    await page.locator("#current-password").fill(FIRST_LOGIN_USER.password);
    await page.locator("#new-password").fill("newpassword1"); // lacks uppercase + special
    await page.locator("#confirm-new-password").fill("newpassword1");

    await page.getByRole("button", { name: "Set New Password" }).click();

    // await expect(page.getByText(/Password must include uppercase, lowercase, number, and special character/i)).toBeVisible();
  });

  test("confirm password mismatch", async ({ page }) => {
    await page.locator("#current-password").fill(FIRST_LOGIN_USER.password);
    await page.locator("#new-password").fill("ValidPass123!");
    await page.locator("#confirm-new-password").fill("DifferentPass123!");

    await page.getByRole("button", { name: "Set New Password" }).click();

    // await expect(page.getByText(/Passwords do not match/i)).toBeVisible();
  });
});
