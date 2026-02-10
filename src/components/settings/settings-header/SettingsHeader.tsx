import { SettingsIcon } from "lucide-react";

export function SettingsHeader() {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-2 mb-2">
        <SettingsIcon className="w-8 h-8 text-primary" />
        <h1 className="text-3xl font-bold text-primary">Settings</h1>
      </div>
      <p className="text-muted-foreground">
        Manage your account, system preferences, and application settings
      </p>
    </div>
  );
}
