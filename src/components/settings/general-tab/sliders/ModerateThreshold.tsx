import { Badge, Label, Slider } from "@/components/ui";
import { ThresholdSettings } from "@/types/settings";

interface ModerateThresholdProps {
  thresholds: ThresholdSettings;
  setThresholds: (settings: ThresholdSettings) => void;
}

export function ModerateThreshold({
  thresholds,
  setThresholds,
}: ModerateThresholdProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <Label className="text-base font-semibold flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#FCD116]"></div>
            Moderate Success Threshold
          </Label>
          <p className="text-sm text-muted-foreground">
            Projects with success rate {thresholds.moderateRiskMin}% –{" "}
            {thresholds.likelySuccessfulMin - 1}% are moderate risk
          </p>
        </div>
        <Badge className="bg-[#FCD116]/20 text-yellow-800 hover:bg-[#FCD116]/20 text-base px-2 py-0.5">
          {thresholds.moderateRiskMin}%
        </Badge>
      </div>

      <Slider
        value={[thresholds.moderateRiskMin]}
        onValueChange={(value) =>
          setThresholds({
            ...thresholds,
            moderateRiskMin: value[0],
          })
        }
        min={30}
        max={80}
        step={1}
        className="w-full cursor-pointer"
      />

      <div className="flex justify-between text-xs text-muted-foreground">
        <span>30%</span>
        <span>80%</span>
      </div>
    </div>
  );
}
