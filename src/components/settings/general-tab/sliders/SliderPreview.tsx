import { ThresholdSettings } from "@/types/settings";
import { SettingsIcon } from "lucide-react";

interface SliderPreview {
  thresholdSettings: ThresholdSettings;
}

export function SliderPreview({ thresholdSettings }: SliderPreview) {
  const ranges = [
    {
      label: "Likely Successful",
      value: `${thresholdSettings.likelySuccessfulMin}% - 100%`,
      dot: "bg-green-500",
      text: "text-foreground",
    },
    {
      label: "Moderate Risk",
      value: `${thresholdSettings.moderateRiskMin}% - ${thresholdSettings.likelySuccessfulMin - 1}%`,
      dot: "bg-[#FCD116]",
      text: "text-foreground",
    },
    {
      label: "At Risk",
      value: `${thresholdSettings.atRiskMin}% - ${thresholdSettings.moderateRiskMin - 1}%`,
      dot: "bg-orange-500",
      text: "text-foreground",
    },
    {
      label: "Needs Revision",
      value: `< ${thresholdSettings.atRiskMin}%`,
      dot: "bg-[#CE1126]",
      text: "text-foreground",
    },
  ];

  return (
    <div className="rounded-lg border bg-muted/30 p-4">
      <h4 className="font-medium mb-3 flex items-center gap-2 truncate text-sm text-foreground">
        <SettingsIcon className="w-4 h-4 text-muted-foreground" />
        Current Classification Ranges
      </h4>

      <div className="space-y-2">
        {ranges.map((range) => (
          <div
            key={range.label}
            className="rounded-md border bg-background px-3 py-2"
          >
            <div className="mb-1 flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <span className={`h-2 w-2 rounded-full ${range.dot}`} />
              {range.label}
            </div>
            <p className={`text-sm font-semibold ${range.text}`}>
              {range.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
