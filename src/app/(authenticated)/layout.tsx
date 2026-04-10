"use client";

import { AppLayoutComponent } from "@/components/app-layout";
import { AuthLoadingScreen } from "@/components/auth/AuthLoadingScreen";
import { useAuth } from "@/contexts/auth.context";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AuthenticatedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { isAuthenticated, ready, requiresPasswordChange } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (ready && !isAuthenticated) {
      router.push("/login");
    }

    if (
      ready &&
      isAuthenticated &&
      requiresPasswordChange &&
      pathname !== "/change-password"
    ) {
      router.push("/change-password");
    }
  }, [ready, isAuthenticated, requiresPasswordChange, pathname, router]);

  if (!ready) {
    return <AuthLoadingScreen />;
  }

  if (!isAuthenticated) {
    return <AuthLoadingScreen message="Redirecting to login..." />;
  }

  if (requiresPasswordChange) {
    return children;
  }

  // Both ADMIN and EVALUATOR can access authenticated routes
  // Role-specific restrictions are handled in child layouts
  return <AppLayoutComponent>{children}</AppLayoutComponent>;
}
