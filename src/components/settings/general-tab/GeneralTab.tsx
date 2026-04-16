import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Separator,
  TabsContent,
} from "@/components/ui";
import { TrendingUp, Save, Loader2 } from "lucide-react";
import {
  SliderPreview,
  HighThreshold,
  ModerateThreshold,
  RiskThreshold,
  NeedsRevisionThreshold,
} from "./sliders";
import { ThresholdSettings } from "@/types/settings";
import { useState } from "react";
import { toast } from "sonner";

interface GeneralTabProps {
  isAdmin: boolean;
  handleSaveThresholds: (thresholdSettings: ThresholdSettings) => void;
  isSavingThresholds: boolean;
  thresholdSettings: ThresholdSettings;
}

function clampThresholds(next: ThresholdSettings): ThresholdSettings {
  const clampedAtRiskMin = Math.max(30, Math.min(next.atRiskMin, 98));
  const clampedModerateRiskMin = Math.max(
    clampedAtRiskMin + 1,
    Math.min(next.moderateRiskMin, 99)
  );
  const clampedLikelySuccessfulMin = Math.max(
    clampedModerateRiskMin + 1,
    Math.min(next.likelySuccessfulMin, 100)
  );

  return {
    likelySuccessfulMin: clampedLikelySuccessfulMin,
    moderateRiskMin: clampedModerateRiskMin,
    atRiskMin: clampedAtRiskMin,
  };
}

export function GeneralTab({
  isAdmin,
  handleSaveThresholds,
  isSavingThresholds,
  thresholdSettings,
}: GeneralTabProps) {
  const [thresholds, setThresholds] = useState(() =>
    clampThresholds(thresholdSettings)
  );
  const [isDirty, setIsDirty] = useState(false);

  const effectiveThresholds = useState(() => {
    if (!isDirty) {
      return clampThresholds(thresholdSettings);
    }
    return thresholds;
  })[0];

  const updateThresholds = (next: ThresholdSettings) => {
    setThresholds(clampThresholds(next));
    setIsDirty(true);
  };

  const handleSave = () => {
    if (
      effectiveThresholds.likelySuccessfulMin <=
      effectiveThresholds.moderateRiskMin
    ) {
      toast.error(
        "Likely Successful threshold must be greater than Moderate Risk threshold"
      );
      return;
    }

    if (thresholds.moderateRiskMin <= thresholds.atRiskMin) {
      toast.error(
        "Moderate Risk threshold must be greater than At Risk threshold"
      );
      return;
    }

    handleSaveThresholds(effectiveThresholds);
  };

  return (
    <div id="settings-general-tab">
      {isAdmin && (
        <TabsContent value="general" className="space-y-4">
          <Card className="gap-0 border-border shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base text-[#0033A0]">
                <TrendingUp className="w-4 h-4" />
                Success Rate Classification
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Configure threshold values used to classify project success
                rates.
              </p>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className="lg:col-span-2 space-y-3">
                  <HighThreshold
                    thresholds={effectiveThresholds}
                    setThresholds={updateThresholds}
                  />
                  <Separator />
                  <ModerateThreshold
                    thresholds={effectiveThresholds}
                    setThresholds={updateThresholds}
                  />
                  <Separator />
                  <RiskThreshold
                    thresholds={effectiveThresholds}
                    setThresholds={updateThresholds}
                  />
                  <Separator />
                  <NeedsRevisionThreshold thresholds={effectiveThresholds} />
                </div>

                <div className="lg:col-span-1">
                  <SliderPreview thresholdSettings={effectiveThresholds} />
                </div>
              </div>

              <div className="mt-5 flex justify-end">
                <Button
                  onClick={handleSave}
                  disabled={isSavingThresholds || !isDirty}
                  className="bg-[#0033A0] hover:bg-[#0033A0]/90 min-w-52"
                >
                  {isSavingThresholds ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4 mr-2" />
                  )}
                  Save Threshold Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      )}
    </div>
  );
}
