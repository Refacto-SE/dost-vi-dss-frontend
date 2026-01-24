import { Label, Input } from "@/components/ui";
import { cn } from "@/lib/utils";

interface LoginEmailProps {
  email: string;
  setEmail: (value: string) => void;
  emailError: string;
  onBlur?: () => void;
}

export default function LoginEmail({
  email,
  setEmail,
  emailError,
  onBlur,
}: LoginEmailProps) {
  const hasError = !!emailError;

  return (
    <div className="space-y-2">
      <Label htmlFor="email" className={cn(hasError && "text-red-600")}>
        Email
      </Label>
      <Input
        id="email"
        type="email"
        placeholder="name@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        onBlur={onBlur}
        required
        autoComplete="email"
        aria-invalid={hasError}
        aria-describedby={hasError ? "email-error" : undefined}
        className={cn(
          "h-11",
          hasError && "border-red-500 focus-visible:ring-red-500"
        )}
      />
      {hasError && (
        <p
          id="email-error"
          className="text-sm text-red-600 flex items-center gap-1"
        >
          <svg
            className="h-4 w-4"
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z"
              clipRule="evenodd"
            />
          </svg>
          {emailError}
        </p>
      )}
    </div>
  );
}
