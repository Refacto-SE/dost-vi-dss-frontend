# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: submit-prediction-feedback.spec.ts >> Feedback End-to-End >> Helpful
- Location: src\e2e\submit-prediction-feedback.spec.ts:22:7

# Error details

```
TimeoutError: locator.click: Timeout 25000ms exceeded.
Call log:
  - waiting for getByRole('link', { name: 'AI Prediction' })

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
    - main [ref=e2]:
        - generic [ref=e5]:
            - generic [ref=e6]:
                - img "DOSTlogo" [ref=e9]
                - heading "DOST Region VI" [level=1] [ref=e10]
                - paragraph [ref=e11]: Decision Support System
                - paragraph [ref=e12]: SETUP Program Evaluation Platform
            - generic [ref=e13]:
                - generic [ref=e14]:
                    - generic [ref=e15]: Welcome Back
                    - generic [ref=e16]: Log in to access the evaluation dashboard
                - generic [ref=e18]:
                    - generic [ref=e19]:
                        - generic [ref=e20]: Email
                        - textbox "Email" [ref=e21]:
                            - /placeholder: name@example.com
                            - text: test@dost.gov.ph
                    - generic [ref=e22]:
                        - generic [ref=e23]: Password
                        - generic [ref=e24]:
                            - textbox "Password" [ref=e25]:
                                - /placeholder: Enter your password
                                - text: TestPass123
                            - button "Show password" [ref=e26] [cursor=pointer]:
                                - img
                    - alert [ref=e27]:
                        - img [ref=e28]
                        - generic [ref=e30]: Invalid credentials
                    - button "Log In" [ref=e31] [cursor=pointer]
                    - button "Forgot password?" [ref=e33]
            - paragraph [ref=e35]: © 2025 Department of Science and Technology Region VI
    - region "Notifications alt+T"
    - generic [ref=e40] [cursor=pointer]:
        - button "Open Next.js Dev Tools" [ref=e41]:
            - img [ref=e42]
        - generic [ref=e45]:
            - button "Open issues overlay" [ref=e46]:
                - generic [ref=e47]:
                    - generic [ref=e48]: "4"
                    - generic [ref=e49]: "5"
                - generic [ref=e50]:
                    - text: Issue
                    - generic [ref=e51]: s
            - button "Collapse issues badge" [ref=e52]:
                - img [ref=e53]
    - alert [ref=e55]
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  |
  3  | const TEST_USER = {
  4  |   email: "test@dost.gov.ph",
  5  |   password: "TestPass123",
  6  | };
  7  |
  8  | test.describe("Feedback End-to-End", () => {
  9  |   test.beforeEach(async ({ page }) => {
  10 |     await page.goto("http://localhost:3000/login");
  11 |     await page.getByRole("textbox", { name: "Email" }).fill(TEST_USER.email);
  12 |     await page
  13 |       .getByRole("textbox", { name: "Password" })
  14 |       .fill(TEST_USER.password);
  15 |     await page.getByRole("button", { name: "Log In" }).click();
> 16 |     await page.getByRole("link", { name: "AI Prediction" }).click();
     |                                                             ^ TimeoutError: locator.click: Timeout 25000ms exceeded.
  17 |     await page.getByRole("button", { name: "Skip" }).click();
  18 |     await page.getByText("Evaluator Feedback").scrollIntoViewIfNeeded();
  19 |     await expect(page.getByText("Evaluator Feedback")).toBeVisible();
  20 |   });
  21 |
  22 |   test("Helpful", async ({ page }) => {
  23 |     await page.getByRole("button", { name: "Give Feedback" }).click();
  24 |     const helpfulButton = page.getByRole("button", {
  25 |       name: "Helpful Looks right",
  26 |     });
  27 |     await helpfulButton.click();
  28 |   });
  29 |
  30 |   test("Not Helpful", async ({ page }) => {
  31 |     await page.getByRole("button", { name: "Give Feedback" }).click();
  32 |     const notHelpfulButton = page.getByRole("button", {
  33 |       name: "Not helpful Needs review",
  34 |     });
  35 |     await notHelpfulButton.click({ force: true });
  36 |
  37 |     await expect(
  38 |       page.getByRole("button", { name: "Low" }).first()
  39 |     ).toBeVisible();
  40 |     await page.getByRole("button", { name: "Medium" }).nth(1).click();
  41 |     await page.getByRole("button", { name: "High" }).nth(3).click();
  42 |     await page.getByRole("button", { name: "Medium" }).nth(4).click();
  43 |     await page.getByRole("button", { name: "Submit Feedback" }).click();
  44 |   });
  45 | });
  46 |
```
