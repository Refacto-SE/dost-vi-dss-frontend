import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Separator,
  TabsContent,
} from "@/components/ui";
import { TrendingUp, Save, Loader2, Edit, X } from "lucide-react";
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
  const [isEditing, setIsEditing] = useState(false);
  const [isDirty, setIsDirty] = useState(false);

  const effectiveThresholds = isDirty
    ? thresholds
    : clampThresholds(thresholdSettings);

  const updateThresholds = (next: ThresholdSettings) => {
    setThresholds(clampThresholds(next));
    setIsDirty(true);
  };

  const handleEditStart = () => {
    setThresholds(clampThresholds(thresholdSettings));
    setIsDirty(false);
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setThresholds(clampThresholds(thresholdSettings));
    setIsDirty(false);
    setIsEditing(false);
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
    setIsEditing(false);
    setIsDirty(false);
  };

  return (
    <div id="settings-general-tab">
      {isAdmin && (
        <TabsContent value="general" className="space-y-4">
          <Card className="gap-0 border-border shadow-sm">
            <CardHeader className="pb-3 flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base font-semibold tracking-tight text-[#0033A0]">
                <TrendingUp className="h-4 w-4" />
                Success Rate Classification
              </CardTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleEditStart}
                className={`cursor-pointer rounded-full text-[#0033A0] transition-opacity duration-200 hover:bg-blue-50 ${
                  isEditing ? "invisible" : "visible"
                }`}
                aria-label="Edit threshold settings"
              >
                <Edit className="h-5 w-5" />
                <Edit className="h-5 w-5" />
              </Button>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="mb-4 text-sm text-slate-600">
              <p className="mb-4 text-sm text-slate-600">
                Configure threshold values used to classify project success
                rates.
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className="lg:col-span-2 space-y-3">
                  <HighThreshold
                    thresholds={effectiveThresholds}
                    setThresholds={updateThresholds}
                    disabled={!isEditing}
                  />
                  <Separator />
                  <ModerateThreshold
                    thresholds={effectiveThresholds}
                    setThresholds={updateThresholds}
                    disabled={!isEditing}
                  />
                  <Separator />
                  <RiskThreshold
                    thresholds={effectiveThresholds}
                    setThresholds={updateThresholds}
                    disabled={!isEditing}
                  />
                  <Separator />
                  <NeedsRevisionThreshold thresholds={effectiveThresholds} />
                </div>

                <div className="lg:col-span-1">
                  <SliderPreview thresholdSettings={effectiveThresholds} />
                </div>
              </div>

              <div
                className={`mt-5 flex min-h-11 justify-end gap-4 transition-opacity duration-200 ${
                  isEditing ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
                aria-hidden={!isEditing}
              >
                <Button
                  type="button"
                  onClick={handleCancelEdit}
                  className="cursor-pointer border border-slate-200 bg-slate-100 text-slate-800 hover:bg-slate-200"
                  className="cursor-pointer border border-slate-200 bg-slate-100 text-slate-800 hover:bg-slate-200"
                >
                  <X className="h-4 w-4" />
                  <X className="h-4 w-4" />
                  Cancel
                </Button>
                <Button
                  onClick={handleSave}
                  disabled={isSavingThresholds || !isDirty}
                  className="min-w-52 cursor-pointer bg-primary hover:bg-primary/90"
                >
                  {isSavingThresholds ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="mr-2 h-4 w-4" />
                    <Save className="mr-2 h-4 w-4" />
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
