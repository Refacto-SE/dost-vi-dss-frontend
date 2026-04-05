import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  fetchSettingsGeneral,
  fetchSettingsProfile,
  fetchSettingsSecurity,
  patchSettingsProfile,
  patchSettingsSecurity,
} from "@/services/settings.service";
import { userKeys } from "../user-management";
import { SettingsUpdateProfile } from "@/types/settings";
import { toast } from "sonner";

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

export function usePatchSettingsSecurity() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: patchSettingsSecurity,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["settingsSecurity"] });
    },
  });
}
