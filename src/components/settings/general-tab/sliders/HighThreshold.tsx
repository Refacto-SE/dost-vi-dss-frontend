import { Badge, Label, Slider } from "@/components/ui";
import { ThresholdSettings } from "@/types/settings";

interface HighThresholdProps {
  thresholdSettings: ThresholdSettings;
  setThresholdSettings: (settings: ThresholdSettings) => void;
}

export function HighThreshold({
  thresholdSettings,
  setThresholdSettings,
}: HighThresholdProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <Label className="text-base font-semibold flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            High Success Threshold
          </Label>
          <p className="text-sm text-muted-foreground">
            Projects with success rate ≥ {thresholdSettings.highSuccessMin}% are
            considered highly successful
          </p>
        </div>
        <Badge className="bg-green-100 text-green-700 hover:bg-green-100 text-lg px-4 py-1">
          {thresholdSettings.highSuccessMin}%
        </Badge>
      </div>
      <Slider
        value={[thresholdSettings.highSuccessMin]}
        onValueChange={(value) =>
          setThresholdSettings({
            ...thresholdSettings,
            highSuccessMin: value[0],
          })
        }
        min={50}
        max={100}
        step={1}
        className="w-full"
      />
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>50%</span>
        <span>100%</span>
      </div>
    </div>
  );
}
