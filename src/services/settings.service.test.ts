import { beforeEach, describe, expect, it, vi } from "vitest";
import { api } from "@/lib/api";
import { API_ROUTES } from "@/lib/api/routes";
import {
  fetchSettingsGeneral,
  patchSettingsGeneral,
  fetchSettingsSecurity,
  patchSettingsSessionTimeout,
} from "./settings.service";

vi.mock("@/lib/api", () => ({
  api: {
    patch: vi.fn(),
    post: vi.fn(),
    get: vi.fn(),
  },
}));

describe("settings service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("fetches threshold settings from GET /system-config", async () => {
    vi.mocked(api.get).mockResolvedValueOnce({
      data: {
        data: {
          likelySuccessfulMin: 75,
          moderateRiskMin: 60,
          atRiskMin: 45,
        },
      },
    });

    const result = await fetchSettingsGeneral();

    expect(api.get).toHaveBeenCalledWith(API_ROUTES.SYSTEM_CONFIG.GET);
    expect(result).toEqual({
      likelySuccessfulMin: 75,
      moderateRiskMin: 60,
      atRiskMin: 45,
    });
  });

  it("updates threshold settings via PATCH /system-config", async () => {
    vi.mocked(api.patch).mockResolvedValueOnce({
      status: 200,
      data: {
        message: "Threshold settings updated successfully.",
        data: {
          likelySuccessfulMin: 80,
          moderateRiskMin: 65,
          atRiskMin: 50,
        },
      },
    });

    const result = await patchSettingsGeneral({
      likelySuccessfulMin: 80,
      moderateRiskMin: 65,
      atRiskMin: 50,
    });

    expect(api.patch).toHaveBeenCalledWith(
      API_ROUTES.SYSTEM_CONFIG.UPDATE,
      {
        thresholdSettings: {
          likelySuccessfulMin: 80,
          moderateRiskMin: 65,
          atRiskMin: 50,
        },
      },
      expect.objectContaining({
        validateStatus: expect.any(Function),
      })
    );

    expect(result.status).toBe(200);
    expect(result.data).toEqual({
      likelySuccessfulMin: 80,
      moderateRiskMin: 65,
      atRiskMin: 50,
    });
  });

  it("fetches session timeout from GET /system-config", async () => {
    vi.mocked(api.get).mockResolvedValueOnce({
      data: {
        data: {
          sessionTimeoutMinutes: 120,
        },
      },
    });

    const result = await fetchSettingsSecurity();

    expect(api.get).toHaveBeenCalledWith(API_ROUTES.SYSTEM_CONFIG.GET);
    expect(result.system.sessionTimeout).toBe(120);
  });

  it("updates session timeout via PATCH /system-config", async () => {
    vi.mocked(api.patch).mockResolvedValueOnce({
      status: 200,
      data: {
        message: "System config updated",
        data: {
          sessionTimeoutMinutes: 30,
        },
      },
    });

    const result = await patchSettingsSessionTimeout(30);

    expect(api.patch).toHaveBeenCalledWith(
      API_ROUTES.SYSTEM_CONFIG.UPDATE,
      {
        sessionTimeoutMinutes: 30,
      },
      expect.objectContaining({
        validateStatus: expect.any(Function),
      })
    );
    expect(result.status).toBe(200);
    expect(result.data.sessionTimeoutMinutes).toBe(30);
  });
});
