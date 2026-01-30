"use client";

import { AuthLoadingScreen } from "@/components/auth/AuthLoadingScreen";
import { useAuth } from "@/contexts/auth.context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { user, ready } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Only ADMIN role can access admin routes
    if (ready && user && user.role !== "ADMIN") {
      router.replace("/dashboard");
    }
  }, [ready, user, router]);

  // Show loading while checking role
  if (!ready || !user) {
    return <AuthLoadingScreen />;
  }

  // Redirect non-admin users
  if (user.role !== "ADMIN") {
    return <AuthLoadingScreen message="Access denied. Redirecting..." />;
  }

  return <>{children}</>;
}
