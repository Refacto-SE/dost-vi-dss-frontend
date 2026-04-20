import { expect, test, type Page, type Route } from "@playwright/test";

type ApiResponse<T, M = Record<string, unknown>> = {
  success: boolean;
  statusCode: number;
  message: string;
  correlationId: string;
  timestamp: string;
  path: string;
  data: T;
  meta?: M;
};

type ProjectStatus = "INPROGRESS" | "GRADUATED" | "TERMINATED" | "WITHDRAWN";

type ApiProject = {
  id: string;
  project_title: string;
  proponent_name: string;
  status: ProjectStatus;
  overall_success_rate: number;
  budget: number;
  sector: string;
  last_updated: string;
  created_at: string;
};

test.describe("Project database status update flow", () => {
  test("updates a project status from in progress to graduated", async ({
    page,
  }) => {
    const projects: ApiProject[] = [
      {
        id: "1",
        project_title: "Solar Dryer Expansion",
        proponent_name: "Panay Food Processors",
        status: "INPROGRESS",
        overall_success_rate: 81,
        budget: 1500000,
        sector: "Food",
        last_updated: "2026-04-14T09:30:00.000Z",
        created_at: "2026-04-10T08:00:00.000Z",
      },
    ];

    await mockProjectStatusUpdateFlow(page, projects);

    await page.goto("/project-database");

    await expect(
      page.getByRole("heading", { name: "Projects Database" })
    ).toBeVisible();
    await expect(page.getByText("Solar Dryer Expansion").first()).toBeVisible();

    const projectRow = page
      .locator("div.border.rounded-xl")
      .filter({ hasText: "Solar Dryer Expansion" });

    await projectRow.getByRole("combobox").click();
    await page.getByRole("option", { name: /graduated/i }).click();

    await expect(
      page.getByRole("heading", { name: /mark as graduated/i })
    ).toBeVisible();
    await expect(page.getByText('"Solar Dryer Expansion"')).toBeVisible();

    const repaymentRate = "75";
    await page.getByLabel(/repayment rate/i).fill(repaymentRate);

    await page.getByRole("button", { name: "Confirm" }).click();

    await expect(projectRow.getByRole("combobox")).toContainText("Graduated");
  });
});

async function mockProjectStatusUpdateFlow(page: Page, projects: ApiProject[]) {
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
        name: "Project Status Tester",
        status: "ACTIVE",
        office: "Central Office",
        position: "Evaluator",
        is_first_login: false,
      })
    );
  });

  await page.route("**/projects/status-counts", async (route) => {
    await fulfillJson(
      route,
      buildApiResponse("/projects/status-counts", buildStatusCounts(projects))
    );
  });

  await page.route("**/projects*", async (route) => {
    if (route.request().method() !== "GET") {
      await route.fallback();
      return;
    }

    const url = new URL(route.request().url());
    const requestedStatus = url.searchParams.get("status")?.toUpperCase() as
      | ProjectStatus
      | undefined;
    const pageNumber = Number(url.searchParams.get("page") ?? "1");
    const limit = Number(url.searchParams.get("limit") ?? "5");
    const search = (url.searchParams.get("search") ?? "").toLowerCase();

    const filteredProjects = projects.filter((project) => {
      const matchesStatus = requestedStatus
        ? project.status === requestedStatus
        : true;
      const matchesSearch = [
        project.project_title,
        project.proponent_name,
        project.sector,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search);

      return matchesStatus && matchesSearch;
    });

    const start = (pageNumber - 1) * limit;
    const data = filteredProjects.slice(start, start + limit);

    await fulfillJson(
      route,
      buildApiResponse("/projects", data, {
        page: pageNumber,
        limit,
        itemCount: data.length,
        pageCount: Math.max(1, Math.ceil(filteredProjects.length / limit)),
        totalCount: filteredProjects.length,
        hasPreviousPage: pageNumber > 1,
        hasNextPage: start + limit < filteredProjects.length,
      })
    );
  });

  await page.route("**/projects/1/status", async (route) => {
    expect(route.request().method()).toBe("PATCH");

    const payload = route.request().postDataJSON() as {
      status: ProjectStatus;
      repayment_rate: number;
    };

    expect(payload).toEqual({ status: "GRADUATED", repayment_rate: 75 });

    projects[0] = {
      ...projects[0],
      status: payload.status,
      last_updated: "2026-04-15T10:00:00.000Z",
    };

    await fulfillJson(
      route,
      buildApiResponse("/projects/1/status", projects[0])
    );
  });
}

function buildStatusCounts(projects: ApiProject[]) {
  return {
    INPROGRESS: projects.filter((project) => project.status === "INPROGRESS")
      .length,
    GRADUATED: projects.filter((project) => project.status === "GRADUATED")
      .length,
    TERMINATED: projects.filter((project) => project.status === "TERMINATED")
      .length,
    WITHDRAWN: projects.filter((project) => project.status === "WITHDRAWN")
      .length,
  };
}

function buildApiResponse<T, M = Record<string, unknown>>(
  path: string,
  data: T,
  meta?: M
): ApiResponse<T, M> {
  return {
    success: true,
    statusCode: 200,
    message: "OK",
    correlationId: "playwright-correlation-id",
    timestamp: "2026-04-14T09:30:00.000Z",
    path,
    data,
    ...(meta ? { meta } : {}),
  };
}

async function fulfillJson(route: Route, response: unknown) {
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify(response),
  });
}
