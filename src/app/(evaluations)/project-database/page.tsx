"use client";

import { ProjectDatabase } from "@/components/project-database";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();
  const handleNavigate = (page: string) => {
    router.push(page);
  };

  return <ProjectDatabase onNavigate={handleNavigate} />;
}
