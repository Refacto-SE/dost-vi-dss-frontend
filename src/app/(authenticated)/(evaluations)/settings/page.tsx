import { Settings } from "@/components/settings";
import { AuthProvider } from "@/contexts/auth.context";
import { Toaster } from "sonner";

export default function SettingsPage() {
  return (
    <div>
      <AuthProvider>
        <Settings />
      </AuthProvider>
      <Toaster />
    </div>
  );
}
