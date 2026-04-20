import { expect, test, type Page } from "@playwright/test";
import {
  buildApiResponse,
  createEvaluationDetails,
  type EvaluationDetails,
  fulfillJson,
  type ProjectMinimal,
} from "./recommendation-test-helpers";

test.describe("Recommendation editing flow", () => {
  test("edits a recommendation and shows the saved values", async ({
    page,
  }) => {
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

    const evaluation = createEvaluationDetails();

    await mockRecommendationEditFlow(page, {
      project,
      evaluation,
    });

    await page.goto("/recommendation?projectId=project-1", {
      waitUntil: "domcontentloaded",
    });

    await expect(
      page.getByRole("heading", { name: "AI-Generated Recommendations" })
    ).toBeVisible({ timeout: 30_000 });
    await expect(page.getByText("Sustainable Fisheries Program")).toBeVisible();

    await page.locator(".tour-reco-edit button").click();

    await expect(
      page.getByText("Update recommendation details below.")
    ).toBeVisible();

    const titleField = page.locator('input[maxlength="120"]').first();
    await titleField.fill("Strengthen cold-chain logistics");

    const descriptionField = page.locator("textarea").first();
    await descriptionField.fill(
      "Expand cold-chain capacity and monitoring so fisheries outputs stay viable during transport to regional markets."
    );

    await page.locator("select").first().selectOption("Critical Impact");

    const saveRecommendation = page.waitForResponse((response) => {
      if (response.request().method() !== "PATCH" || !response.ok()) {
        return false;
      }
      try {
        const pathname = new URL(response.url()).pathname;
        return pathname.endsWith("/recommendations/recommendation-1");
      } catch {
        return false;
      }
    });

    await page.getByRole("button", { name: /save changes/i }).click();
    await saveRecommendation;

    await expect(
      page.getByText("Recommendation updated successfully.")
    ).toBeVisible({ timeout: 25_000 });

    const activeCard = page.locator(".tour-reco-card").filter({
      hasText: "Strengthen cold-chain logistics",
    });

    await expect(activeCard.locator('[data-slot="card-title"]')).toHaveText(
      "Strengthen cold-chain logistics"
    );
    await expect(
      activeCard.locator('[data-slot="card-description"]').first()
    ).toHaveText(
      "Expand cold-chain capacity and monitoring so fisheries outputs stay viable during transport to regional markets."
    );
    await expect(activeCard).toContainText("Critical Impact");

    // Assert unchanged action items instead of the old title
    await expect(activeCard).toContainText(
      "Map current storage bottlenecks across partner sites."
    );
    await expect(activeCard).toContainText(
      "Pilot refrigerated transport for high-volume routes."
    );

    // Optional: make the replacement explicit
    await expect(activeCard).not.toContainText("Improve distribution planning");
  });
});

async function mockRecommendationEditFlow(
  page: Page,
  {
    project,
    evaluation,
  }: {
    project: ProjectMinimal;
    evaluation: EvaluationDetails;
  }
) {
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
        name: "Recommendation Tester",
        status: "ACTIVE",
        office: "Central Office",
        position: "Evaluator",
        is_first_login: false,
      })
    );
  });

  await page.route("**/projects", async (route) => {
    if (route.request().method() !== "GET") {
      await route.fallback();
      return;
    }

    const url = new URL(route.request().url());
    if (url.searchParams.get("view") !== "minimal") {
      await route.fallback();
      return;
    }

    await fulfillJson(
      route,
      buildApiResponse("/projects?view=minimal", [project])
    );
  });

  await page.route("**/evaluation/project-1", async (route) => {
    await fulfillJson(
      route,
      buildApiResponse("/evaluation/project-1", evaluation)
    );
  });

  await page.route("**/recommendations/recommendation-1*", async (route) => {
    const url = new URL(route.request().url());
    if (url.pathname.includes("/action-items")) {
      await route.fallback();
      return;
    }

    const payload = route.request().postDataJSON() as {
      title?: string;
      description?: string;
      impact_level?: string;
    };

    evaluation.section_results[0].recommendation = {
      ...evaluation.section_results[0].recommendation,
      title:
        payload.title ?? evaluation.section_results[0].recommendation.title,
      description:
        payload.description ??
        evaluation.section_results[0].recommendation.description,
      impact_level:
        payload.impact_level ??
        evaluation.section_results[0].recommendation.impact_level,
    };

    await fulfillJson(
      route,
      buildApiResponse(
        "/recommendations/recommendation-1",
        evaluation.section_results[0].recommendation
      )
    );

    expect(payload).toEqual({
      title: "Strengthen cold-chain logistics",
      description:
        "Expand cold-chain capacity and monitoring so fisheries outputs stay viable during transport to regional markets.",
      impact_level: "Critical Impact",
    });
  });
}
