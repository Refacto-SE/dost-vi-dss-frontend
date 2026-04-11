import { describe, expect, it } from "vitest";
import {
  SESSION_TIMEOUT_FALLBACK_MINUTES,
  toSessionTimeoutMs,
} from "./sessionTimeout.helpers";

describe("session timeout helpers", () => {
  it("converts minutes to milliseconds", () => {
    expect(toSessionTimeoutMs(30)).toBe(1_800_000);
    expect(toSessionTimeoutMs(1)).toBe(60_000);
  });

  it("uses safe fallback when value is invalid", () => {
    expect(toSessionTimeoutMs(0)).toBe(
      SESSION_TIMEOUT_FALLBACK_MINUTES * 60 * 1000
    );
    expect(toSessionTimeoutMs(Number.NaN)).toBe(
      SESSION_TIMEOUT_FALLBACK_MINUTES * 60 * 1000
    );
  });
});
