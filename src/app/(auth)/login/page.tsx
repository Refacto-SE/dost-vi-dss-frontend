import { LoginPageInterface } from "@/components/auth/login-page";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-primary via-primary to-destructive/90 p-4">
      <div className="w-full max-w-md">
        <LoginPageInterface />
      </div>
    </div>
  );
}
