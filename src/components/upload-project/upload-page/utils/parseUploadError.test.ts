import { AxiosError } from "axios";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mockSharedErrorMessage = vi.fn();
const mockErrorStatusCode = vi.fn();

vi.mock("@/lib/errors", () => ({
  getErrorMessage: (...args: unknown[]) => mockSharedErrorMessage(...args),
  getErrorStatusCode: (...args: unknown[]) => mockErrorStatusCode(...args),
}));

import { parseUploadError } from "./parseUploadError";

function setSharedError(message: string, statusCode: number | null) {
  mockSharedErrorMessage.mockReturnValue(message);
  mockErrorStatusCode.mockReturnValue(statusCode);
}

describe("parseUploadError", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns a friendly timeout message for Axios timeout errors", () => {
    setSharedError("request failed", null);
    const timeoutError = new AxiosError("aborted", "ECONNABORTED");

    const parsed = parseUploadError(timeoutError);

    expect(parsed.isTimeout).toBe(true);
    expect(parsed.message).toContain("could not finish analyzing");
  });

  it("returns a timeout message when the error text says it timed out", () => {
    setSharedError("The request timed out", null);

    const parsed = parseUploadError(new Error("x"));

    expect(parsed.isTimeout).toBe(true);
    expect(parsed.message).toContain("could not finish analyzing");
  });

  it("returns a file size message for status code 413", () => {
    setSharedError("Payload Too Large", 413);

    const parsed = parseUploadError(new Error("x"));

    expect(parsed.isTimeout).toBe(false);
    expect(parsed.message).toContain("too large");
  });

  it("returns a file format message for status code 422", () => {
    setSharedError("Unprocessable", 422);

    const parsed = parseUploadError(new Error("x"));

    expect(parsed.isTimeout).toBe(false);
    expect(parsed.message).toContain("could not process");
  });

  it("returns a general technical message for server errors", () => {
    setSharedError("Server blew up", 503);

    const parsed = parseUploadError(new Error("x"));

    expect(parsed.isTimeout).toBe(false);
    expect(parsed.message).toContain("technical error");
  });

  it("keeps the original shared message for other errors", () => {
    setSharedError("Something else", 400);

    const parsed = parseUploadError(new Error("x"));

    expect(parsed.isTimeout).toBe(false);
    expect(parsed.message).toBe("Something else");
  });
});
