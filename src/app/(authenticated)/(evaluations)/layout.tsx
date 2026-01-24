"use client";

export default function EvaluationsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Both ADMIN and EVALUATOR can access evaluations routes
  // Parent (authenticated) layout already checks authentication
  // No additional role check needed here

  return <>{children}</>;
}
