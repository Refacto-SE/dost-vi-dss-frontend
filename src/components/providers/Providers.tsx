"use client";

import { useState, ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "@/contexts/auth.context";
import { UploadProvider } from "@/contexts/upload.context";
import { SessionTimeoutGuard } from "@/components/session/SessionTimeoutGuard";

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            gcTime: 5 * 60 * 1000,
            refetchOnWindowFocus: false,
            retry: 1,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <SessionTimeoutGuard />
        <UploadProvider>{children}</UploadProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
