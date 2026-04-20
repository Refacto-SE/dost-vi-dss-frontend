import { Shield } from "lucide-react";
import {
  CardContent,
  CardHeader,
  CardTitle,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui";
import { SystemSettings } from "@/types/settings";

interface SessionMgmtProps {
  systemSettings: SystemSettings;
  onSessionTimeoutChange: (nextTimeout: number) => void;
  role: boolean;
  isSaving: boolean;
}

export function SessionMgmt({
  systemSettings,
  onSessionTimeoutChange,
  role,
  isSaving,
}: SessionMgmtProps) {
  return (
    <div className="w-full md:w-1/2">
      <CardHeader>
        <CardTitle className="mt-2 mb-5 flex items-center gap-2 text-primary">
          <Shield className="w-5 h-5" />
          Session Management
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <Label>Session Timeout</Label>
            <p className="text-sm text-muted-foreground">
              Automatically log out after inactivity
            </p>
          </div>
          <Select
            value={systemSettings.sessionTimeout.toString()}
            onValueChange={(value) =>
              onSessionTimeoutChange(parseInt(value, 10))
            }
            disabled={!role || isSaving}
          >
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="30">30 minutes</SelectItem>
              <SelectItem value="60">1 hour</SelectItem>
              <SelectItem value="120">2 hours</SelectItem>
              <SelectItem value="240">4 hours</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </div>
  );
}
