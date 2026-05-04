import { test, expect } from "@playwright/test";

//add real admin and evaluator credentials

const ADMIN_USER = {
  email: "admin@dost.gov.ph",
  password: "AdminPass123!",
};

const EVALUATOR_USER = {
  email: "evaluator@dost.gov.ph",
  password: "EvaluatorPass123!!",
};

test.describe("Login End-to-End", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("http://localhost:3000/login");
  });

  test("Invalid Credentials", async ({ page }) => {
    await page
      .getByRole("textbox", { name: "Email" })
      .fill("fake.user@dost.gov.ph");
    await page.getByRole("textbox", { name: "Password" }).fill("Fakepass123!");
    await page.getByRole("button", { name: "Log In" }).click();
    await expect(page.locator("form")).toContainText("Invalid credentials");
  });

  test("Password Only", async ({ page }) => {
    await page
      .getByRole("textbox", { name: "Password" })
      .fill("passwordOnly123!");
    await page.getByRole("button", { name: "Log In" }).click();
    await expect(page.getByText("Email is required.")).toBeVisible();
  });

  test("Email Only", async ({ page }) => {
    await page
      .getByRole("textbox", { name: "Email" })
      .fill("email.only@dost.gov.ph");
    await page.getByRole("button", { name: "Log In" }).click();
    await expect(page.getByText("Password is required.")).toBeVisible();
  });

  test("Admin Login", async ({ page }) => {
    await page.getByRole("textbox", { name: "Email" }).fill(ADMIN_USER.email);
    await page
      .getByRole("textbox", { name: "Password" })
      .fill(ADMIN_USER.password);
    await page.getByRole("button", { name: "Log In" }).click();
    await page
      .getByRole("button", { name: "Skip" })
      .click({ timeout: 1000 })
      .catch(() => {});
    await expect(
      page.getByRole("link", { name: "User Management" })
    ).toBeVisible();
  });

  test("Evaluator login", async ({ page }) => {
    await page
      .getByRole("textbox", { name: "Email" })
      .fill(EVALUATOR_USER.email);
    await page
      .getByRole("textbox", { name: "Password" })
      .fill(EVALUATOR_USER.password);
    await page.getByRole("button", { name: "Log In" }).click();
    await page
      .getByRole("button", { name: "Skip" })
      .click({ timeout: 1000 })
      .catch(() => {});
    await expect(
      page.getByRole("link", { name: "User Management" })
    ).toHaveCount(0);
  });
});
