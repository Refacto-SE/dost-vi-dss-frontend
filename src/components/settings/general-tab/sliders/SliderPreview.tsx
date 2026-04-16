import { ThresholdSettings } from "@/types/settings";
import { SettingsIcon } from "lucide-react";

interface SliderPreview {
  thresholdSettings: ThresholdSettings;
}

export function SliderPreview({ thresholdSettings }: SliderPreview) {
  return (
    <div className="p-3 bg-linear-to-br from-[#0033A0]/5 to-[#FCD116]/5 mr-6 h-full rounded-lg border border-[#0033A0]/20">
      <h4 className="font-semibold mb-2 flex items-center gap-2 truncate">
        <SettingsIcon className="w-4 h-4 text-[#0033A0]" />
        Current Classification Ranges
      </h4>

      <div className="space-y-2 ml-3 mr-3">
        <div className="p-2.5 bg-white rounded-md border border-green-200 pl-5">
          <div className="flex items-center gap-1.5 mb-1">
            <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
            <p className="text-xs sm:text-sm md:text-lg font-medium text-green-700 truncate">
              Likely Successful
            </p>
          </div>
          <p className="text-sm sm:text-base md:text-xl font-semibold text-green-600 truncate">
            {thresholdSettings.likelySuccessfulMin}% – 100%
          </p>
        </div>

        <div className="p-2.5 bg-white rounded-md border border-[#FCD116]/40 pl-5">
          <div className="flex items-center gap-1.5 mb-1">
            <div className="w-2.5 h-2.5 rounded-full bg-[#FCD116]"></div>
            <p className="text-xs sm:text-sm md:text-lg font-medium text-yellow-800 truncate">
              Moderate Risk
            </p>
          </div>
          <p className="text-sm sm:text-base md:text-xl font-semibold text-yellow-700 truncate">
            {thresholdSettings.moderateRiskMin}% –{" "}
            {thresholdSettings.likelySuccessfulMin - 1}%
          </p>
        </div>

        <div className="p-2.5 bg-white rounded-md border border-orange-500/40 pl-5">
          <div className="flex items-center gap-1.5 mb-1">
            <div className="w-2.5 h-2.5 rounded-full bg-orange-500"></div>
            <p className="text-xs sm:text-sm md:text-lg font-medium text-orange-600 truncate">
              At Risk
            </p>
          </div>
          <p className="text-sm sm:text-base md:text-xl font-semibold text-orange-600 truncate">
            {thresholdSettings.atRiskMin}% –{" "}
            {thresholdSettings.moderateRiskMin - 1}%
          </p>
        </div>

        <div className="p-2.5 bg-white rounded-md border border-[#CE1126]/40 pl-5">
          <div className="flex items-center gap-1.5 mb-1">
            <div className="w-2.5 h-2.5 rounded-full bg-[#CE1126]"></div>
            <p className="text-xs sm:text-sm md:text-lg font-medium text-[#CE1126] truncate">
              Needs Revision
            </p>
          </div>
          <p className="text-sm sm:text-base md:text-xl font-semibold text-[#CE1126] truncate">
            &lt; {thresholdSettings.atRiskMin}%
          </p>
        </div>
      </div>
    </div>
  );
}
