import { LoginPageInterface } from "@/components/auth/login-page";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-primary via-primary to-destructive/90 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <LoginPageInterface />
      </div>
    </div>
  );
}
