# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: full-login.spec.ts >> Login End-to-End >> Evaluator login
- Location: src\e2e\full-login.spec.ts:55:7

# Error details

```
TimeoutError: locator.click: Timeout 25000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Skip' })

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
                            - text: evaluator@dost.gov.ph
                    - generic [ref=e22]:
                        - generic [ref=e23]: Password
                        - generic [ref=e24]:
                            - textbox "Password" [ref=e25]:
                                - /placeholder: Enter your password
                                - text: EvaluatorPass123!!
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
  3  | //add real admin and evaluator credentials
  4  |
  5  | const ADMIN_USER = {
  6  |   email: "admin@dost.gov.ph",
  7  |   password: "AdminPass123!",
  8  | };
  9  |
  10 | const EVALUATOR_USER = {
  11 |   email: "evaluator@dost.gov.ph",
  12 |   password: "EvaluatorPass123!!",
  13 | };
  14 |
  15 | test.describe("Login End-to-End", () => {
  16 |   test.beforeEach(async ({ page }) => {
  17 |     await page.goto("http://localhost:3000/login");
  18 |   });
  19 |
  20 |   test("Invalid Credentials", async ({ page }) => {
  21 |     await page
  22 |       .getByRole("textbox", { name: "Email" })
  23 |       .fill("fake.user@dost.gov.ph");
  24 |     await page.getByRole("textbox", { name: "Password" }).fill("Fakepass123!");
  25 |     await page.getByRole("button", { name: "Log In" }).click();
  26 |     await expect(page.locator("form")).toContainText("Invalid credentials");
  27 |   });
  28 |
  29 |   test("Password Only", async ({ page }) => {
  30 |     await page
  31 |       .getByRole("textbox", { name: "Password" })
  32 |       .fill("passwordOnly123!");
  33 |     await page.getByRole("button", { name: "Log In" }).click();
  34 |     await expect(page.getByText("Email is required.")).toBeVisible();
  35 |   });
  36 |
  37 |   test("Email Only", async ({ page }) => {
  38 |     await page
  39 |       .getByRole("textbox", { name: "Email" })
  40 |       .fill("email.only@dost.gov.ph");
  41 |     await page.getByRole("button", { name: "Log In" }).click();
  42 |     await expect(page.getByText("Password is required.")).toBeVisible();
  43 |   });
  44 |
  45 |   test("Admin Login", async ({ page }) => {
  46 |     await page.getByRole("textbox", { name: "Email" }).fill(ADMIN_USER.email);
  47 |     await page
  48 |       .getByRole("textbox", { name: "Password" })
  49 |       .fill(ADMIN_USER.password);
  50 |     await page.getByRole("button", { name: "Log In" }).click();
  51 |     await page.getByRole("button", { name: "Skip" }).click();
  52 |     await expect(page.getByText("User Management")).toBeVisible();
  53 |   });
  54 |
  55 |   test("Evaluator login", async ({ page }) => {
  56 |     await page
  57 |       .getByRole("textbox", { name: "Email" })
  58 |       .fill(EVALUATOR_USER.email);
  59 |     await page
  60 |       .getByRole("textbox", { name: "Password" })
  61 |       .fill(EVALUATOR_USER.password);
  62 |     await page.getByRole("button", { name: "Log In" }).click();
> 63 |     await page.getByRole("button", { name: "Skip" }).click();
     |                                                      ^ TimeoutError: locator.click: Timeout 25000ms exceeded.
  64 |     await expect(
  65 |       page.getByRole("link", { name: "User Management" })
  66 |     ).toHaveCount(0);
  67 |   });
  68 | });
  69 |
```
