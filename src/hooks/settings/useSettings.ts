import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import {
  fetchSettingsGeneral,
  fetchSettingsProfile,
  fetchSettingsSecurity,
  patchSettingsGeneral,
  patchSettingsProfile,
  patchSettingsSessionTimeout,
  patchSettingsSecurity,
} from "@/services/settings.service";
import { userKeys } from "../user-management";
import {
  SecurityData,
  SettingsUpdateProfile,
  ThresholdSettings,
} from "@/types/settings";
import { toast } from "sonner";
import {
  SESSION_TIMEOUT_STORAGE_KEY,
  SESSION_TIMEOUT_UPDATED_EVENT,
} from "@/utils/session/sessionTimeout.helpers";

// FETCH
export function useSettingsGeneral() {
  return useQuery({
    queryKey: ["settingsGeneral"],
    queryFn: fetchSettingsGeneral,
  });
}

export function useSettingsProfile() {
  return useQuery({
    queryKey: ["settingsProfile"],
    queryFn: fetchSettingsProfile,
  });
}

export function useSettingsSecurity() {
  return useQuery<SecurityData, AxiosError>({
    queryKey: ["settingsSecurity"],
    queryFn: fetchSettingsSecurity,
  });
}

// PATCH
export function usePatchSettingsProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (update: SettingsUpdateProfile) => patchSettingsProfile(update),
    onSuccess: (result) => {
      toast.success(result.message);
      queryClient.invalidateQueries({ queryKey: ["settingsProfile"] });
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });
    },
    onError: () => {
      toast.error("Failed to update profile.");
    },
  });
}

export function usePatchSettingsGeneral() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (thresholdSettings: ThresholdSettings) =>
      patchSettingsGeneral(thresholdSettings),
    onMutate: async (nextThresholds) => {
      await queryClient.cancelQueries({ queryKey: ["settingsGeneral"] });

      const previousThresholds = queryClient.getQueryData<ThresholdSettings>([
        "settingsGeneral",
      ]);

      queryClient.setQueryData<ThresholdSettings>(
        ["settingsGeneral"],
        nextThresholds
      );

      return { previousThresholds };
    },
    onSuccess: (result) => {
      if (result.status === 200) {
        toast.success(result.message);
        queryClient.setQueryData(["settingsGeneral"], result.data);
        queryClient.invalidateQueries({ queryKey: ["settingsGeneral"] });
        return;
      }

      if (result.status === 403) {
        toast.error(
          "Access denied. Only admins can update threshold settings."
        );
        return;
      }

      toast.error(result.message || "Failed to update threshold settings.");
    },
    onError: (_error, _variables, context) => {
      if (context?.previousThresholds) {
        queryClient.setQueryData(
          ["settingsGeneral"],
          context.previousThresholds
        );
      }
      toast.error("Failed to update threshold settings.");
    },
  });
}

export function usePatchSettingsSecurity() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: patchSettingsSecurity,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["settingsSecurity"] });
    },
  });
}

export function usePatchSettingsSessionTimeout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: patchSettingsSessionTimeout,
    onSuccess: (result) => {
      if (result.status === 200) {
        if (typeof window !== "undefined") {
          localStorage.setItem(
            SESSION_TIMEOUT_STORAGE_KEY,
            String(result.data.sessionTimeoutMinutes)
          );
          window.dispatchEvent(new Event(SESSION_TIMEOUT_UPDATED_EVENT));
        }
        toast.success(result.message);
        queryClient.invalidateQueries({ queryKey: ["settingsSecurity"] });
        return;
      }

      toast.error(result.message || "Failed to update session timeout.");
    },
    onError: (error: AxiosError) => {
      if (error.response?.status === 403) {
        toast.error("Access denied. Only admins can change session timeout.");
        return;
      }

      toast.error("Failed to update session timeout.");
    },
  });
}
