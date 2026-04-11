export const SESSION_TIMEOUT_FALLBACK_MINUTES = 60;
export const SESSION_TIMEOUT_STORAGE_KEY = "sessionTimeoutMinutes";
export const SESSION_TIMEOUT_UPDATED_EVENT = "session-timeout-updated";

export function toSessionTimeoutMs(minutes: number): number {
  const safeMinutes =
    Number.isFinite(minutes) && minutes >= 1
      ? minutes
      : SESSION_TIMEOUT_FALLBACK_MINUTES;

  return safeMinutes * 60 * 1000;
}
