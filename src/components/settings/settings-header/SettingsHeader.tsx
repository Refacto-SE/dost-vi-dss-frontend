import { SettingsIcon } from "lucide-react";

export function SettingsHeader() {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-2 mb-2">
        <SettingsIcon className="w-6 h-6 text-[#0033A0]" />
        <h1 className="text-2xl font-bold text-[#0033A0]">Settings</h1>
      </div>
      <p className="text-muted-foreground">
        Manage your account, system preferences, and application settings
      </p>
    </div>
  );
}
