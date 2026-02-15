import { Badge, Label, Slider } from "@/components/ui";
import { ThresholdSettings } from "@/types/settings";
import { CheckCircle } from "lucide-react";

interface ConfidenceThresholdProps {
  thresholdSettings: ThresholdSettings;
  setThresholdSettings: (settings: ThresholdSettings) => void;
}

export function ConfidenceThreshold({
  thresholdSettings,
  setThresholdSettings,
}: ConfidenceThresholdProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <Label className="text-base font-semibold flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-[#0033A0]" />
            Minimum Confidence Level
          </Label>
          <p className="text-sm text-muted-foreground">
            Predictions with confidence ≥ {thresholdSettings.confidenceMin}% are
            considered reliable
          </p>
        </div>
        <Badge className="bg-[#0033A0]/10 text-[#0033A0] hover:bg-[#0033A0]/10 text-lg px-4 py-1">
          {thresholdSettings.confidenceMin}%
        </Badge>
      </div>
      <Slider
        value={[thresholdSettings.confidenceMin]}
        onValueChange={(value) =>
          setThresholdSettings({
            ...thresholdSettings,
            confidenceMin: value[0],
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
