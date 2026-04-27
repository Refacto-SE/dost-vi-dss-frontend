# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: add-new-user.spec.ts >> User management add new user flow >> submits the add-user form and shows a pending verification badge
- Location: src\e2e\add-new-user.spec.ts:27:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'User Management' })
Expected: visible
Timeout: 30000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 30000ms
  - waiting for getByRole('heading', { name: 'User Management' })

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
    - main [ref=e2]:
        - paragraph [ref=e6]: Loading...
    - region "Notifications alt+T"
```

# Test source

```ts
  1   | import { expect, test, type Page, type Route } from "@playwright/test";
  2   |
  3   | type ApiResponse<T, M = Record<string, unknown>> = {
  4   |   success: boolean;
  5   |   statusCode: number;
  6   |   message: string;
  7   |   correlationId: string;
  8   |   timestamp: string;
  9   |   path: string;
  10  |   data: T;
  11  |   meta?: M;
  12  | };
  13  |
  14  | type ApiUser = {
  15  |   id: string;
  16  |   name: string;
  17  |   email: string;
  18  |   role: "ADMIN" | "EVALUATOR";
  19  |   status: "ACTIVE" | "PENDING_VERIFICATION";
  20  |   office: string;
  21  |   position: string;
  22  |   evaluation_count: number;
  23  |   created_at: string;
  24  | };
  25  |
  26  | test.describe("User management add new user flow", () => {
  27  |   test("submits the add-user form and shows a pending verification badge", async ({
  28  |     page,
  29  |   }) => {
  30  |     const existingUsers: ApiUser[] = [
  31  |       {
  32  |         id: "evaluator-1",
  33  |         name: "Nel Tuden",
  34  |         email: "nel.test@dost.gov.ph",
  35  |         role: "EVALUATOR",
  36  |         status: "ACTIVE",
  37  |         office: "Regional Office VI",
  38  |         position: "Regional Director",
  39  |         evaluation_count: 3,
  40  |         created_at: "2026-04-10T08:00:00.000Z",
  41  |       },
  42  |     ];
  43  |
  44  |     await mockAdminSession(page, existingUsers);
  45  |
  46  |     await page.goto("/user-management", { waitUntil: "domcontentloaded" });
  47  |
  48  |     await expect(
  49  |       page.getByRole("heading", { name: "User Management" })
> 50  |     ).toBeVisible({ timeout: 30_000 });
      |       ^ Error: expect(locator).toBeVisible() failed
  51  |
  52  |     await page.getByRole("button", { name: /add new user/i }).click();
  53  |
  54  |     await expect(page.getByText("Step 1 of 2")).toBeVisible();
  55  |     await page.getByLabel("First Name *").fill("Elmor");
  56  |     await page.getByLabel("Last Name *").fill("Cortez");
  57  |     await page.getByLabel("Email Address *").fill("elmor.cortez@dost.gov.ph");
  58  |
  59  |     await page.getByRole("button", { name: /next step/i }).click();
  60  |
  61  |     await expect(
  62  |       page.getByRole("heading", { name: "Office & Role" })
  63  |     ).toBeVisible();
  64  |     await page.getByLabel("Office / Department *").fill("Regional Office");
  65  |     await page.getByLabel("Position *").fill("Project Officer");
  66  |
  67  |     await page.getByRole("button", { name: /complete registration/i }).click();
  68  |
  69  |     // After create, the list refetches (`usersLoading` shows skeletons without `data-tour`).
  70  |     // Wait for the new row before scoping to the tour card.
  71  |     await expect(page.getByText("Elmor Cortez").first()).toBeVisible({
  72  |       timeout: 45_000,
  73  |     });
  74  |
  75  |     const newUserCard = page
  76  |       .locator('[data-tour="user-card"]')
  77  |       .filter({ hasText: "Elmor Cortez" });
  78  |
  79  |     await expect(newUserCard).toBeVisible({ timeout: 15_000 });
  80  |     await expect(newUserCard).toContainText("elmor.cortez@dost.gov.ph");
  81  |     await expect(newUserCard).toContainText("pending verification");
  82  |     await expect(
  83  |       page.getByText("User Elmor Cortez added successfully")
  84  |     ).toBeVisible({ timeout: 25_000 });
  85  |   });
  86  | });
  87  |
  88  | async function mockAdminSession(page: Page, users: ApiUser[]) {
  89  |   await page.route("**/auth/refresh", async (route) => {
  90  |     await fulfillJson(
  91  |       route,
  92  |       buildApiResponse("/auth/refresh", {
  93  |         access_token: "playwright-access-token",
  94  |         password_change_required: false,
  95  |       })
  96  |     );
  97  |   });
  98  |
  99  |   await page.route("**/auth/profile", async (route) => {
  100 |     await fulfillJson(
  101 |       route,
  102 |       buildApiResponse("/auth/profile", {
  103 |         id: "admin-1",
  104 |         email: "admin@dost.gov.ph",
  105 |         role: "ADMIN",
  106 |         name: "Test Admin",
  107 |         status: "ACTIVE",
  108 |         office: "Central Office",
  109 |         position: "Administrator",
  110 |         is_first_login: false,
  111 |       })
  112 |     );
  113 |   });
  114 |
  115 |   await page.route("**/users/summary", async (route) => {
  116 |     await fulfillJson(
  117 |       route,
  118 |       buildApiResponse("/users/summary", buildSummary(users))
  119 |     );
  120 |   });
  121 |
  122 |   await page.route("**/users/all*", async (route) => {
  123 |     const url = new URL(route.request().url());
  124 |     const pageNumber = Number(url.searchParams.get("page") ?? "1");
  125 |     const limit = Number(url.searchParams.get("limit") ?? "5");
  126 |     const search = (url.searchParams.get("search") ?? "").toLowerCase();
  127 |
  128 |     const filteredUsers = users.filter((user) =>
  129 |       [user.name, user.email, user.office, user.position]
  130 |         .join(" ")
  131 |         .toLowerCase()
  132 |         .includes(search)
  133 |     );
  134 |
  135 |     const start = (pageNumber - 1) * limit;
  136 |     const data = filteredUsers.slice(start, start + limit);
  137 |
  138 |     await fulfillJson(
  139 |       route,
  140 |       buildApiResponse("/users/all", data, {
  141 |         page: pageNumber,
  142 |         limit,
  143 |         itemCount: data.length,
  144 |         pageCount: Math.max(1, Math.ceil(filteredUsers.length / limit)),
  145 |         totalCount: filteredUsers.length,
  146 |         hasPreviousPage: pageNumber > 1,
  147 |         hasNextPage: start + limit < filteredUsers.length,
  148 |       })
  149 |     );
  150 |   });
```
