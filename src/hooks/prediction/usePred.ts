import { useQuery } from "@tanstack/react-query";
import { fetchProjects } from "@/services/predService";

export function useProjects() {
  return useQuery({
    queryKey: ["projects"],
    queryFn: fetchProjects,
  });
}
