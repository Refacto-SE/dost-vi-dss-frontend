import { Label, Input } from "@/components/ui";

interface LoginPasswordProps {
  password: string;
  setPassword: (value: string) => void;
  passwordError: string;
}

export default function LoginPassword({
  password,
  setPassword,
  passwordError,
}: LoginPasswordProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor="password">Password</Label>
      <Input
        id="password"
        type="password"
        placeholder="Enter your password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        className="h-11"
      />
      {passwordError && <p className="text-sm text-red-500">{passwordError}</p>}
    </div>
  );
}
