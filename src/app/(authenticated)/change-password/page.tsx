import { ChangePasswordForm } from "@/components/auth/change-password/ChangePasswordForm";

export default function ChangePasswordPage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-primary via-primary to-destructive/90 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <ChangePasswordForm />
      </div>
    </div>
  );
}
