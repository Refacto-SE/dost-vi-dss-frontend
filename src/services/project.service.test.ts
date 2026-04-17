import { beforeEach, describe, expect, it, vi } from "vitest";

const apiGetMock = vi.fn();
const apiPatchMock = vi.fn();
const apiDeleteMock = vi.fn();
const unwrapPaginatedApiResponseMock = vi.fn();
const unwrapSingleApiResponseMock = vi.fn();

vi.mock("@/lib/api/client", () => ({
  api: {
    get: (...args: unknown[]) => apiGetMock(...args),
    patch: (...args: unknown[]) => apiPatchMock(...args),
    delete: (...args: unknown[]) => apiDeleteMock(...args),
  },
}));

vi.mock("@/utils/project-database/projectDatabaseHelper", () => ({
  unwrapPaginatedApiResponse: (...args: unknown[]) =>
    unwrapPaginatedApiResponseMock(...args),
  unwrapSingleApiResponse: (...args: unknown[]) =>
    unwrapSingleApiResponseMock(...args),
}));

import { API_ROUTES } from "@/lib/api/routes";
import {
  deleteProject,
  getProjects,
  getStatusCounts,
  searchProjects,
  updateProjectStatus,
} from "./project.service";

describe("project.service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("gets paginated projects with the given filters", async () => {
    const params = { page: 2, limit: 10, search: "solar" };
    const responseBody = { data: [{ id: "1" }] };
    const parsedResponse = {
      data: [{ id: "1" }],
      meta: {
        page: 2,
        limit: 10,
        itemCount: 1,
        pageCount: 1,
        totalCount: 1,
        hasPreviousPage: true,
        hasNextPage: false,
      },
    };

    apiGetMock.mockResolvedValue({ data: responseBody });
    unwrapPaginatedApiResponseMock.mockReturnValue(parsedResponse);

    await expect(getProjects(params)).resolves.toEqual(parsedResponse);

    expect(apiGetMock).toHaveBeenCalledWith(API_ROUTES.PROJECT.LIST, {
      params,
    });
    expect(unwrapPaginatedApiResponseMock).toHaveBeenCalledWith(
      responseBody,
      API_ROUTES.PROJECT.LIST
    );
  });

  it("searches projects with the same list endpoint", async () => {
    const params = { search: "farm", page: 1, limit: 5 };
    const responseBody = { data: [{ id: "2" }] };
    const parsedResponse = {
      data: [{ id: "2" }],
      meta: {
        page: 1,
        limit: 5,
        itemCount: 1,
        pageCount: 1,
        totalCount: 1,
        hasPreviousPage: false,
        hasNextPage: false,
      },
    };

    apiGetMock.mockResolvedValue({ data: responseBody });
    unwrapPaginatedApiResponseMock.mockReturnValue(parsedResponse);

    await expect(searchProjects(params)).resolves.toEqual(parsedResponse);

    expect(apiGetMock).toHaveBeenCalledWith(API_ROUTES.PROJECT.LIST, {
      params,
    });
    expect(unwrapPaginatedApiResponseMock).toHaveBeenCalledWith(
      responseBody,
      API_ROUTES.PROJECT.LIST
    );
  });

  it("updates project status after validating the project id", async () => {
    const responseBody = { data: { id: "7", status: "INPROGRESS" } };
    const parsedProject = { id: "7", status: "INPROGRESS" };

    apiPatchMock.mockResolvedValue({ data: responseBody });
    unwrapSingleApiResponseMock.mockReturnValue(parsedProject);

    await expect(
      updateProjectStatus({ projectId: "7", status: "INPROGRESS" })
    ).resolves.toEqual(parsedProject);

    expect(apiPatchMock).toHaveBeenCalledWith(
      API_ROUTES.PROJECT.UPDATE_STATUS("7"),
      { status: "INPROGRESS" }
    );
    expect(unwrapSingleApiResponseMock).toHaveBeenCalledWith(responseBody);
  });

  it("includes repayment_rate in the request body when provided", async () => {
    const responseBody = { data: { id: "7", status: "GRADUATED" } };
    const parsedProject = { id: "7", status: "GRADUATED" };

    apiPatchMock.mockResolvedValue({ data: responseBody });
    unwrapSingleApiResponseMock.mockReturnValue(parsedProject);

    await expect(
      updateProjectStatus({
        projectId: "7",
        status: "GRADUATED",
        repayment_rate: 75,
      })
    ).resolves.toEqual(parsedProject);

    expect(apiPatchMock).toHaveBeenCalledWith(
      API_ROUTES.PROJECT.UPDATE_STATUS("7"),
      { status: "GRADUATED", repayment_rate: 75 }
    );
    expect(unwrapSingleApiResponseMock).toHaveBeenCalledWith(responseBody);
  });

  it("throws an error when updateProjectStatus receives an invalid project id", async () => {
    await expect(
      updateProjectStatus({ projectId: "0", status: "INPROGRESS" })
    ).rejects.toThrow("Invalid projectId");

    expect(apiPatchMock).not.toHaveBeenCalled();
  });

  it("gets project status counts", async () => {
    const responseBody = {
      data: {
        INPROGRESS: 4,
        GRADUATED: 3,
        TERMINATED: 1,
        WITHDRAWN: 0,
      },
    };
    const parsedCounts = responseBody.data;

    apiGetMock.mockResolvedValue({ data: responseBody });
    unwrapSingleApiResponseMock.mockReturnValue(parsedCounts);

    await expect(getStatusCounts()).resolves.toEqual(parsedCounts);

    expect(apiGetMock).toHaveBeenCalledWith(API_ROUTES.PROJECT.STATUS_COUNTS);
    expect(unwrapSingleApiResponseMock).toHaveBeenCalledWith(responseBody);
  });

  it("deletes a project when the project id is valid", async () => {
    apiDeleteMock.mockResolvedValue({});

    await expect(deleteProject("9")).resolves.toBeUndefined();

    expect(apiDeleteMock).toHaveBeenCalledWith(API_ROUTES.PROJECT.DELETE("9"));
  });

  it("throws an error when deleteProject receives an empty id", async () => {
    await expect(deleteProject("")).rejects.toThrow("Invalid projectId");

    expect(apiDeleteMock).not.toHaveBeenCalled();
  });
});
