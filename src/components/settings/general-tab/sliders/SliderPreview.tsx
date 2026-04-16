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
    <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-4 shadow-sm">
      <h4 className="mb-3 flex items-center gap-2 truncate text-sm font-semibold text-slate-800">
        <SettingsIcon className="h-4 w-4 text-slate-500" />
        Current Classification Ranges
      </h4>

      <div className="space-y-2">
        {ranges.map((range) => (
          <div
            key={range.label}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2"
          >
            <div className="mb-1 flex items-center gap-2 text-xs font-medium text-slate-600">
              <span className={`h-2 w-2 rounded-full ${range.dot}`} />
              {range.label}
            </div>
            <p className={`text-sm font-semibold ${range.text} tracking-tight`}>
              {range.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
