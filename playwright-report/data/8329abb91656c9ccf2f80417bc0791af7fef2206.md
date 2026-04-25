# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: edit-recommendation.spec.ts >> Recommendation editing flow >> edits a recommendation and shows the saved values
- Location: src\e2e\edit-recommendation.spec.ts:11:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'AI-Generated Recommendations' })
Expected: visible
Timeout: 30000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 30000ms
  - waiting for getByRole('heading', { name: 'AI-Generated Recommendations' })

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
  1   | import { expect, test, type Page } from "@playwright/test";
  2   | import {
  3   |   buildApiResponse,
  4   |   createEvaluationDetails,
  5   |   type EvaluationDetails,
  6   |   fulfillJson,
  7   |   type ProjectMinimal,
  8   | } from "./recommendation-test-helpers";
  9   |
  10  | test.describe("Recommendation editing flow", () => {
  11  |   test("edits a recommendation and shows the saved values", async ({
  12  |     page,
  13  |   }) => {
  14  |     const project: ProjectMinimal = {
  15  |       id: "project-1",
  16  |       project_title: "Sustainable Fisheries Program",
  17  |       proponent_name: "Coastal Innovation Group",
  18  |       overall_success_rate: 82,
  19  |       overall_confidence: 88,
  20  |       created_at: "2026-04-05T08:00:00.000Z",
  21  |       evaluated_at: "2026-04-12T08:00:00.000Z",
  22  |       sector: "Agriculture",
  23  |     };
  24  |
  25  |     const evaluation = createEvaluationDetails();
  26  |
  27  |     await mockRecommendationEditFlow(page, {
  28  |       project,
  29  |       evaluation,
  30  |     });
  31  |
  32  |     await page.goto("/recommendation?projectId=project-1", {
  33  |       waitUntil: "domcontentloaded",
  34  |     });
  35  |
  36  |     await expect(
  37  |       page.getByRole("heading", { name: "AI-Generated Recommendations" })
> 38  |     ).toBeVisible({ timeout: 30_000 });
      |       ^ Error: expect(locator).toBeVisible() failed
  39  |     await expect(page.getByText("Sustainable Fisheries Program")).toBeVisible();
  40  |
  41  |     await page.locator(".tour-reco-edit button").click();
  42  |
  43  |     await expect(
  44  |       page.getByText("Update recommendation details below.")
  45  |     ).toBeVisible();
  46  |
  47  |     const titleField = page.locator('input[maxlength="120"]').first();
  48  |     await titleField.fill("Strengthen cold-chain logistics");
  49  |
  50  |     const descriptionField = page.locator("textarea").first();
  51  |     await descriptionField.fill(
  52  |       "Expand cold-chain capacity and monitoring so fisheries outputs stay viable during transport to regional markets."
  53  |     );
  54  |
  55  |     await page.locator("select").first().selectOption("Critical Impact");
  56  |
  57  |     const saveRecommendation = page.waitForResponse((response) => {
  58  |       if (response.request().method() !== "PATCH" || !response.ok()) {
  59  |         return false;
  60  |       }
  61  |       try {
  62  |         const pathname = new URL(response.url()).pathname;
  63  |         return pathname.endsWith("/recommendations/recommendation-1");
  64  |       } catch {
  65  |         return false;
  66  |       }
  67  |     });
  68  |
  69  |     await page.getByRole("button", { name: /save changes/i }).click();
  70  |     await saveRecommendation;
  71  |
  72  |     await expect(
  73  |       page.getByText("Recommendation updated successfully.")
  74  |     ).toBeVisible({ timeout: 25_000 });
  75  |
  76  |     const activeCard = page.locator(".tour-reco-card").filter({
  77  |       hasText: "Strengthen cold-chain logistics",
  78  |     });
  79  |
  80  |     await expect(activeCard.locator('[data-slot="card-title"]')).toHaveText(
  81  |       "Strengthen cold-chain logistics"
  82  |     );
  83  |     await expect(
  84  |       activeCard.locator('[data-slot="card-description"]').first()
  85  |     ).toHaveText(
  86  |       "Expand cold-chain capacity and monitoring so fisheries outputs stay viable during transport to regional markets."
  87  |     );
  88  |     await expect(activeCard).toContainText("Critical Impact");
  89  |
  90  |     // Assert unchanged action items instead of the old title
  91  |     await expect(activeCard).toContainText(
  92  |       "Map current storage bottlenecks across partner sites."
  93  |     );
  94  |     await expect(activeCard).toContainText(
  95  |       "Pilot refrigerated transport for high-volume routes."
  96  |     );
  97  |
  98  |     // Optional: make the replacement explicit
  99  |     await expect(activeCard).not.toContainText("Improve distribution planning");
  100 |   });
  101 | });
  102 |
  103 | async function mockRecommendationEditFlow(
  104 |   page: Page,
  105 |   {
  106 |     project,
  107 |     evaluation,
  108 |   }: {
  109 |     project: ProjectMinimal;
  110 |     evaluation: EvaluationDetails;
  111 |   }
  112 | ) {
  113 |   await page.route("**/auth/refresh", async (route) => {
  114 |     await fulfillJson(
  115 |       route,
  116 |       buildApiResponse("/auth/refresh", {
  117 |         access_token: "playwright-access-token",
  118 |         password_change_required: false,
  119 |       })
  120 |     );
  121 |   });
  122 |
  123 |   await page.route("**/auth/profile", async (route) => {
  124 |     await fulfillJson(
  125 |       route,
  126 |       buildApiResponse("/auth/profile", {
  127 |         id: "evaluator-1",
  128 |         email: "evaluator@dost.gov.ph",
  129 |         role: "EVALUATOR",
  130 |         name: "Recommendation Tester",
  131 |         status: "ACTIVE",
  132 |         office: "Central Office",
  133 |         position: "Evaluator",
  134 |         is_first_login: false,
  135 |       })
  136 |     );
  137 |   });
  138 |
```
