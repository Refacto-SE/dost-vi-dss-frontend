import { beforeEach, describe, expect, it, vi } from "vitest";

const apiGetMock = vi.fn();

vi.mock("@/lib/api/client", () => ({
  api: {
    get: (...args: unknown[]) => apiGetMock(...args),
  },
}));

import { API_ROUTES } from "@/lib/api/routes";
import {
  exportAllProjects,
  projectExportService,
} from "./project_export.service";

describe("project_export.service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("exports all projects using the export endpoint and request params", async () => {
    const params = { range: "annual" };
    const signal = new AbortController().signal;
    const responseBody = {
      success: true,
      statusCode: 200,
      message: "ok",
      data: [
        {
          project_title: "Solar Dryer",
          company_name: "ABC Company",
          sector: "Agriculture",
          budget: 250000,
          success_score: 88.2,
          status_label: "Passed",
          evaluated_at: "2026-04-10",
          project_status: "GRADUATED",
        },
      ],
    };

    apiGetMock.mockResolvedValue({ data: responseBody });

    await expect(exportAllProjects(params, signal)).resolves.toEqual(
      responseBody.data
    );

    expect(apiGetMock).toHaveBeenCalledWith(API_ROUTES.PROJECT.EXPORT_ALL, {
      params,
      signal,
    });
  });

  it("returns an empty array when the api response has no data list", async () => {
    apiGetMock.mockResolvedValue({ data: { success: true } });

    await expect(
      projectExportService.exportAllProjects({ range: "all" })
    ).resolves.toEqual([]);
  });
});
