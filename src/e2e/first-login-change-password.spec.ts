import { test, expect } from "@playwright/test";

//add real admin and evaluator credentials
const TEST_USER = {
  email: "test@dost.gov.ph",
  password: "TestPass123",
  newpassword: "TestPass123!",
};

test("Change Password on First Login", async ({ page }) => {
  await page.goto("http://localhost:3000/login");
  await page.getByRole("textbox", { name: "Email" }).fill(TEST_USER.email);
  await page
    .getByRole("textbox", { name: "Password" })
    .fill(TEST_USER.password);
  await page.getByRole("button", { name: "Log In" }).click();

  await page.goto("http://localhost:3000/change-password");

  await expect(page.getByText("Change Password")).toBeVisible();
  await page
    .getByRole("textbox", { name: "Temporary Password" })
    .fill(TEST_USER.password);
  await page
    .getByRole("textbox", { name: "New Password", exact: true })
    .fill(TEST_USER.newpassword);
  await page
    .getByRole("textbox", { name: "Confirm New Password" })
    .fill(TEST_USER.newpassword);
  await page.getByRole("button", { name: "Set New Password" }).click();
  await expect(page.locator("#dash-success-rate").getByText("%")).toBeVisible();

  // Change back password
  await page.getByRole("link", { name: "Settings" }).click();
  await expect(page.getByRole("heading", { name: "Settings" })).toBeVisible();
  await page
    .getByRole("button", { name: "Skip" })
    .click({ timeout: 1000 })
    .catch(() => {});
  await page.getByRole("tab", { name: "Security" }).click();
  await page
    .getByRole("textbox", { name: "Current Password" })
    .fill(TEST_USER.password);
  await page.locator("#new-password").fill(TEST_USER.newpassword);
  await page
    .getByRole("textbox", { name: "Confirm New Password" })
    .fill(TEST_USER.newpassword);
  await page.getByRole("button", { name: "Change Password" }).click();
  await expect(
    page
      .getByRole("listitem")
      .filter({ hasText: "Password updated successfully" })
  ).toBeVisible();
});
