import { Label, Input } from "@/components/ui";

interface LoginEmailProps {
  email: string;
  setEmail: (value: string) => void;
  emailError: string;
}

export default function LoginEmail({
  email,
  setEmail,
  emailError,
}: LoginEmailProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor="email">Email</Label>
      <Input
        id="email"
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="h-11"
      />
      {emailError && <p className="text-sm text-red-500">{emailError}</p>}
    </div>
  );
}
