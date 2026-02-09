"use client";

import { useRouter } from "next/navigation";
import { RecommendationsPage } from "@/components/recommendation";
import { ProjectProvider } from "@/components/project-selector";

export default function Recommendation() {
  const router = useRouter();

  return (
    <ProjectProvider>
      <RecommendationsPage onNavigate={router.push} />
    </ProjectProvider>
  );
}
