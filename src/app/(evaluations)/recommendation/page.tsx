"use client";

import { useRouter } from "next/navigation";
import { RecommendationsPage } from "@/components/recommendation";
import { ProjectProvider } from "@/components/recommendation/project-context/ProjectContext";

export default function Recommendation() {
  const router = useRouter();

  const handleNavigate = (page: string) => {
    router.push(page);
  };

  return (
    <ProjectProvider>
      <RecommendationsPage onNavigate={handleNavigate} />
    </ProjectProvider>
  );
}
