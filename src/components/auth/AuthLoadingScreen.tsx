"use client";

interface AuthLoadingScreenProps {
  message?: string;
}

export function AuthLoadingScreen({
  message = "Loading...",
}: AuthLoadingScreenProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="rounded-xl border border-slate-200/80 bg-white/90 px-8 py-7 text-center shadow-sm backdrop-blur-sm">
        <div className="inline-block h-8 w-8 animate-spin rounded-full border-b-2 border-primary" />
        <p className="mt-4 text-slate-600">{message}</p>
      </div>
    </div>
  );
}
