import {
  LoginHeader,
  LoginFooter,
  LoginCard,
} from "@/src/components/auth/login-page";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0033A0] via-[#0033A0] to-[#CE1126]/30 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <LoginHeader />
        <LoginCard />
        <LoginFooter />
      </div>
    </div>
  );
}
