# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: first-login-change-password.spec.ts >> Change Password on First Login
- Location: src\e2e\first-login-change-password.spec.ts:10:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Change Password')
Expected: visible
Timeout: 20000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 20000ms
  - waiting for getByText('Change Password')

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
                    - generic [ref=e22]:
                        - generic [ref=e23]: Password
                        - generic [ref=e24]:
                            - textbox "Password" [ref=e25]:
                                - /placeholder: Enter your password
                            - button "Show password" [ref=e26] [cursor=pointer]:
                                - img
                    - button "Log In" [ref=e27] [cursor=pointer]
                    - button "Forgot password?" [ref=e29]
            - paragraph [ref=e31]: © 2025 Department of Science and Technology Region VI
    - region "Notifications alt+T"
    - generic [ref=e36] [cursor=pointer]:
        - button "Open Next.js Dev Tools" [ref=e37]:
            - img [ref=e38]
        - generic [ref=e41]:
            - button "Open issues overlay" [ref=e42]:
                - generic [ref=e43]:
                    - generic [ref=e44]: "1"
                    - generic [ref=e45]: "2"
                - generic [ref=e46]:
                    - text: Issue
                    - generic [ref=e47]: s
            - button "Collapse issues badge" [ref=e48]:
                - img [ref=e49]
    - alert [ref=e51]
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  |
  3  | //add real admin and evaluator credentials
  4  | const TEST_USER = {
  5  |   email: "test@dost.gov.ph",
  6  |   password: "TestPass123",
  7  |   newpassword: "TestPass123!",
  8  | };
  9  |
  10 | test("Change Password on First Login", async ({ page }) => {
  11 |   await page.goto("http://localhost:3000/login");
  12 |   await page.getByRole("textbox", { name: "Email" }).fill(TEST_USER.email);
  13 |   await page
  14 |     .getByRole("textbox", { name: "Password" })
  15 |     .fill(TEST_USER.password);
  16 |   await page.getByRole("button", { name: "Log In" }).click();
  17 |
  18 |   await page.goto("http://localhost:3000/change-password");
  19 |
> 20 |   await expect(page.getByText("Change Password")).toBeVisible();
     |                                                   ^ Error: expect(locator).toBeVisible() failed
  21 |   await page
  22 |     .getByRole("textbox", { name: "Temporary Password" })
  23 |     .fill(TEST_USER.password);
  24 |   await page
  25 |     .getByRole("textbox", { name: "New Password", exact: true })
  26 |     .fill(TEST_USER.newpassword);
  27 |   await page
  28 |     .getByRole("textbox", { name: "Confirm New Password" })
  29 |     .fill(TEST_USER.newpassword);
  30 |   await page.getByRole("button", { name: "Set New Password" }).click();
  31 |   await expect(page.locator("#dash-success-rate").getByText("%")).toBeVisible();
  32 |
  33 |   // Change back password
  34 |   await page.getByRole("link", { name: "Settings" }).click();
  35 |   await expect(page.getByRole("heading", { name: "Settings" })).toBeVisible();
  36 |   await page.getByRole("button", { name: "Skip" }).click();
  37 |   await page.getByRole("tab", { name: "Security" }).click();
  38 |   await page
  39 |     .getByRole("textbox", { name: "Current Password" })
  40 |     .fill(TEST_USER.password);
  41 |   await page.locator("#new-password").fill(TEST_USER.newpassword);
  42 |   await page
  43 |     .getByRole("textbox", { name: "Confirm New Password" })
  44 |     .fill(TEST_USER.newpassword);
  45 |   await page.getByRole("button", { name: "Change Password" }).click();
  46 |   await expect(
  47 |     page
  48 |       .getByRole("listitem")
  49 |       .filter({ hasText: "Password updated successfully" })
  50 |   ).toBeVisible();
  51 | });
  52 |
```
