import { test, expect } from "@playwright/test";

const TEST_USER = {
  email: "evaluator@dost.gov.ph",
  password: "EvaluatorPass123!!",
};

test.describe("Feedback End-to-End", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("http://localhost:3000/login");
    await page.getByRole("textbox", { name: "Email" }).fill(TEST_USER.email);
    await page
      .getByRole("textbox", { name: "Password" })
      .fill(TEST_USER.password);
    await page.getByRole("button", { name: "Log In" }).click();
    await page
      .getByRole("button", { name: "Skip" })
      .click({ timeout: 1000 })
      .catch(() => {});
    await page.getByRole("link", { name: "AI Prediction" }).click();
    await page.getByText("Evaluator Feedback").scrollIntoViewIfNeeded();
    await expect(page.getByText("Evaluator Feedback")).toBeVisible();
  });

  test("Helpful", async ({ page }) => {
    await page.getByRole("button", { name: "Give Feedback" }).click();
    const helpfulButton = page.getByRole("button", {
      name: "Helpful Looks right",
    });
    await helpfulButton.click();
  });

  test("Not Helpful", async ({ page }) => {
    await page.getByRole("button", { name: "Give Feedback" }).click();
    const notHelpfulButton = page.getByRole("button", {
      name: "Not helpful Needs review",
    });
    await notHelpfulButton.click({ force: true });

    await expect(
      page.getByRole("button", { name: "Low" }).first()
    ).toBeVisible();
    await page.getByRole("button", { name: "Medium" }).nth(1).click();
    await page.getByRole("button", { name: "High" }).nth(3).click();
    await page.getByRole("button", { name: "Medium" }).nth(4).click();
    await page.getByRole("button", { name: "Submit Feedback" }).click();
  });
});
