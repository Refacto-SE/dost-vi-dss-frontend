import { beforeEach, describe, expect, it, vi } from "vitest";
import { api } from "@/lib/api";
import { API_ROUTES } from "@/lib/api/routes";
import {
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
