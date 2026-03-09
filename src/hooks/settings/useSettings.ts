import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  fetchSettingsGeneral,
  fetchSettingsProfile,
  fetchSettingsSecurity,
  patchSettingsProfile,
  patchSettingsSecurity,
} from "@/services/settings.service";
import { userKeys } from "../user-management";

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
  return useQuery({
    queryKey: ["settingsSecurity"],
    queryFn: fetchSettingsSecurity,
  });
}

// PATCH
export function usePatchSettingsProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: patchSettingsProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["settingsProfile"] });
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });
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
