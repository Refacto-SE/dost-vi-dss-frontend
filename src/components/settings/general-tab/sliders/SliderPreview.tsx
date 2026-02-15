import { ThresholdSettings } from "@/types/settings";
import { SettingsIcon } from "lucide-react";

interface SliderPreview {
  thresholdSettings: ThresholdSettings;
}

export function SliderPreview({ thresholdSettings }: SliderPreview) {
  return (
    <div className="p-6 bg-gradient-to-br from-[#0033A0]/5 to-[#FCD116]/5 rounded-xl border border-[#0033A0]/20">
      <h4 className="font-semibold mb-4 flex items-center gap-2">
        <SettingsIcon className="w-4 h-4 text-[#0033A0]" />
        Current Classification Ranges
      </h4>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded-lg border border-green-200 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <p className="font-medium text-green-700">High Success</p>
          </div>
          <p className="text-2xl font-bold text-green-600">
            {thresholdSettings.highSuccessMin}% - 100%
          </p>
        </div>
        <div className="p-4 bg-white rounded-lg border border-[#FCD116]/40 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded-full bg-[#FCD116]"></div>
            <p className="font-medium text-yellow-800">Moderate Success</p>
          </div>
          <p className="text-2xl font-bold text-yellow-700">
            {thresholdSettings.moderateSuccessMin}% -{" "}
            {thresholdSettings.highSuccessMin - 1}%
          </p>
        </div>
        <div className="p-4 bg-white rounded-lg border border-[#CE1126]/40 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded-full bg-[#CE1126]"></div>
            <p className="font-medium text-[#CE1126]">At Risk</p>
          </div>
          <p className="text-2xl font-bold text-[#CE1126]">
            &lt; {thresholdSettings.moderateSuccessMin}%
          </p>
        </div>
      </div>
    </div>
  );
}
