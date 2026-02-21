import { useQuery } from "@tanstack/react-query";
import {
  fetchSettingsGeneral,
  fetchSettingsProfile,
  fetchSettingsSecurity,
} from "@/services/settings.service";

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
