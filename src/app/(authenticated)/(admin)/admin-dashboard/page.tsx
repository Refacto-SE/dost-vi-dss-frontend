"use client";

import { useRouter } from "next/navigation";
import { AdminDashboard } from "@/components/admin-dashboard";

export default function Page() {
  const router = useRouter();

  return <AdminDashboard onNavigate={router.push} />;
}
