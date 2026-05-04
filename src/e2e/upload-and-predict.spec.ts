import { expect, test, type Page } from "@playwright/test";
import {
  buildApiResponse,
  createEvaluationDetails,
  type EvaluationDetails,
  fulfillJson,
  type ProjectMinimal,
} from "./recommendation-test-helpers";

test.describe("Upload to prediction flow", () => {
  test("uploads required documents, evaluates them, and opens the AI Prediction page", async ({
    page,
  }) => {
    const evaluation = createEvaluationDetails();
    const project: ProjectMinimal = {
      id: "project-1",
      project_title: evaluation.project_title,
      proponent_name: evaluation.proponent.name,
      overall_success_rate: evaluation.meta_evaluation.overall_success_rate,
      overall_confidence: evaluation.meta_evaluation.overall_confidence,
      created_at: evaluation.evaluated_at,
      evaluated_at: evaluation.evaluated_at,
      sector: evaluation.sector,
    };

    await mockUploadAndPredictionFlow(page, { evaluation, project });

    await page.goto("/upload-project", {
      waitUntil: "domcontentloaded",
    });
    await expect(
      page.getByRole("heading", { name: "Upload Project Proposal" })
    ).toBeVisible({ timeout: 30_000 });

    await page.locator("#proposal-upload").setInputFiles({
      name: "project-proposal.pdf",
      mimeType: "application/pdf",
      buffer: Buffer.from("%PDF-1.4 fake project proposal"),
    });

    await page.locator("#tna-upload").setInputFiles({
      name: "tna-report.docx",
      mimeType:
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      buffer: Buffer.from("fake tna report content"),
    });

    await expect(page.getByText("project-proposal.pdf").first()).toBeVisible();
    await expect(page.getByText("tna-report.docx").first()).toBeVisible();

    await page.getByRole("button", { name: /submit for ai analysis/i }).click();

    await expect(page).toHaveURL(/\/prediction(?:\?.*)?$/, { timeout: 60_000 });
    await expect(
      page.getByRole("heading", { name: "AI Evaluation Result" })
    ).toBeVisible({ timeout: 30_000 });
    await expect(
      page.getByText("Sustainable Fisheries Program").first()
    ).toBeVisible();
    await expect(page.getByText("Prediction Results")).toBeVisible();
    await expect(
      page
        .locator("span", { hasText: "82" })
        .filter({ hasText: ".00%" })
        .first()
    ).toBeVisible();
    await expect(page.getByText("Moderate Risk").first()).toBeVisible();
    await expect(
      page.getByRole("button", { name: /view ai recommendations/i })
    ).toBeVisible();
  });
});

async function mockUploadAndPredictionFlow(
  page: Page,
  {
    evaluation,
    project,
  }: {
    evaluation: EvaluationDetails;
    project: ProjectMinimal;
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
        name: "Upload Tester",
        status: "ACTIVE",
        office: "Central Office",
        position: "Evaluator",
        is_first_login: false,
      })
    );
  });

  await page.route("**/files/upload", async (route) => {
    expect(route.request().method()).toBe("POST");

    await fulfillJson(
      route,
      buildApiResponse("/files/upload", [
        {
          file_token: "proposal-token-1",
          original_filename: "project-proposal.pdf",
          file_size: 128,
          uploaded_at: "2026-04-14T09:30:00.000Z",
          document_type: "PROJECT_PROPOSAL",
        },
        {
          file_token: "tna-token-1",
          original_filename: "tna-report.docx",
          file_size: 96,
          uploaded_at: "2026-04-14T09:30:00.000Z",
          document_type: "TNA",
        },
      ])
    );
  });

  await page.route("**/evaluate", async (route) => {
    if (route.request().method() !== "POST") {
      await route.fallback();
      return;
    }

    const payload = route.request().postDataJSON() as {
      evaluator_id: string;
      tna_file_token: string;
      proposal_file_token: string;
    };

    await fulfillJson(
      route,
      buildApiResponse("/evaluate", {
        projectId: "project-1",
        message: "Evaluation completed successfully",
      })
    );

    // Assert in the handler after fulfilling so a mismatch never leaves the request hanging
    // (evaluate uses a long client timeout).
    expect(payload).toEqual({
      evaluator_id: "evaluator-1",
      tna_file_token: "tna-token-1",
      proposal_file_token: "proposal-token-1",
    });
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
}
