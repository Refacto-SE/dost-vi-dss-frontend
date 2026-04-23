import { test, expect, Page, Route } from "@playwright/test";

import type { ProjectMinimal } from "@/types/evaluation";

function buildApiResponse<T>(path: string, data: T) {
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

async function fulfillJson(route: Route, response: unknown) {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(response),
  });
}

async function mockPredictionFeedback(page: Page, project: ProjectMinimal) {
  await page.route("**/auth/refresh", async (route) => {
    await fulfillJson(
      route,
      buildApiResponse("/auth/refresh", {
        access_token: "playwright-access-token",
        password_change_required: false,
      })
    );
  });

  await page.route("**/auth/profile", async (route) => {
    await fulfillJson(
      route,
      buildApiResponse("/auth/profile", {
        id: "evaluator-1",
        email: "evaluator@dost.gov.ph",
        role: "EVALUATOR",
        name: "Feedback Tester",
        status: "ACTIVE",
        office: "Central Office",
        position: "Evaluator",
        is_first_login: false,
      })
    );
  });

  await page.route("**/projects?view=minimal", async (route) => {
    await fulfillJson(
      route,
      buildApiResponse("/projects?view=minimal", [project])
    );
  });

  await page.route("**/evaluation/project-1", async (route) => {
    await fulfillJson(
      route,
      buildApiResponse("/evaluation/project-1", { section_results: [] })
    );
  });

  await page.route("**/feedback/project-1", async (route) => {
    const payload = route.request().postDataJSON();
    await fulfillJson(
      route,
      buildApiResponse("/feedback/project-1", {
        message: "Feedback submitted successfully.",
        feedback_state: { submitted_at: new Date().toISOString() },
      })
    );
    expect(payload).toBeDefined();
  });
}

test.describe("Evaluator Feedback flows on prediction page", () => {
  test.beforeEach(async ({ page }) => {
    const project: ProjectMinimal = {
      id: "project-1",
      project_title: "Sustainable Fisheries Program",
      proponent_name: "Coastal Innovation Group",
      overall_success_rate: 82,
      overall_confidence: 88,
      created_at: "2026-04-05T08:00:00.000Z",
      evaluated_at: "2026-04-12T08:00:00.000Z",
      sector: "Agriculture",
    };

    await mockPredictionFeedback(page, project);

    await page.goto("/prediction?projectId=project-1", {
      waitUntil: "domcontentloaded",
    });

    await expect(
      page.getByRole("heading", { name: "Evaluator Feedback" })
    ).toBeVisible({ timeout: 30_000 });
  });

  test("Agree with the Results", async ({ page }) => {
    await page.getByRole("button", { name: /Give Feedback/i }).click();
    await page.getByRole("button", { name: /Helpful/i }).click();

    await expect(
      page.getByText(/Feedback submitted successfully/i)
    ).toBeVisible();
  });

  test("Disagree with the Results", async ({ page }) => {
    await page.getByRole("button", { name: /Give Feedback/i }).click();
    await page.getByRole("button", { name: /Not helpful/i }).click();

    await page.getByRole("button", { name: /Low/i }).first().click();
    await page
      .getByRole("button", { name: /Medium/i })
      .nth(1)
      .click();
    await page.getByRole("button", { name: /High/i }).nth(2).click();

    await page.getByRole("button", { name: /Submit Feedback/i }).click();

    await expect(
      page.getByText(/Feedback submitted successfully/i)
    ).toBeVisible();
  });
});
