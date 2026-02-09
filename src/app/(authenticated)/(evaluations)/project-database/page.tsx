"use client";
import { ProjectDatabase } from "@/components/project-database";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();
  return <ProjectDatabase onNavigate={router.push} />;
}
