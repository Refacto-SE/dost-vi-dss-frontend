"use client";

import { AppLayoutComponent } from "@/components/app-layout";
import { AuthLoadingScreen } from "@/components/auth/AuthLoadingScreen";
import { useAuth } from "@/contexts/auth.context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AuthenticatedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { isAuthenticated, ready } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (ready && !isAuthenticated) {
      router.push("/login");
    }
  }, [ready, isAuthenticated, router]);

  if (!ready) {
    return <AuthLoadingScreen />;
  }

  if (!isAuthenticated) {
    return <AuthLoadingScreen message="Redirecting to login..." />;
  }

  // Both ADMIN and EVALUATOR can access authenticated routes
  // Role-specific restrictions are handled in child layouts
  return <AppLayoutComponent>{children}</AppLayoutComponent>;
}
