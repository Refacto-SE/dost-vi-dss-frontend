import { useQuery } from "@tanstack/react-query";
import { fetchSettings } from "@/services/settings.service";

// example query
export function useSettings() {
  return useQuery({
    queryKey: ["settings"],
    queryFn: fetchSettings,
  });
}
