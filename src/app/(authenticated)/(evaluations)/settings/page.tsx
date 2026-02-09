import { Settings } from "@/components/settings";
import { AuthProvider } from "@/contexts/auth.context";
export default function SettingsPage() {
  return (
    <div className="m-15">
      <AuthProvider>
        <Settings />
      </AuthProvider>
    </div>
  );
}
