import { describe, expect, it } from "vitest";
import { buildListParams, createQueryString } from "./queryParamHelper";

describe("queryParamHelper", () => {
  it("creates a query string by updating and removing values", () => {
    const currentSearchParams = new URLSearchParams(
      "page=2&search=old&status=INPROGRESS"
    );

    const result = createQueryString(currentSearchParams, {
      page: 3,
      search: "solar",
      status: null,
      limit: 10,
      empty: "",
    });

    expect(result).toBe("page=3&search=solar&limit=10");
  });

  it("builds list params and removes empty filter values", () => {
    expect(buildListParams(2, 25, "clean energy", "GRADUATED")).toEqual({
      page: 2,
      limit: 25,
      search: "clean energy",
      status: "GRADUATED",
    });

    expect(buildListParams(1, 10, "", null)).toEqual({
      page: 1,
      limit: 10,
      search: undefined,
      status: undefined,
    });
  });
});
