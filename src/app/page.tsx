"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/auth.context";
import { AuthLoadingScreen } from "@/components/auth/AuthLoadingScreen";

export default function Home() {
  const router = useRouter();
  const { isAuthenticated, ready } = useAuth();

  useEffect(() => {
    // Wait for auth bootstrap to complete before redirecting
    if (!ready) return;

    if (isAuthenticated) {
      router.replace("/dashboard");
    } else {
      router.replace("/login");
    }
  }, [isAuthenticated, ready, router]);

  return <AuthLoadingScreen />;
}
