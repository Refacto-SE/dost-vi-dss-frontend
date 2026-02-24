import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Separator,
  TabsContent,
} from "@/components/ui";
import { TrendingUp, Save } from "lucide-react";
import {
  ConfidenceThreshold,
  RiskThreshold,
  SliderPreview,
  HighThreshold,
  ModerateThreshold,
} from "./sliders";
import { ThresholdSettings } from "@/types/settings";
import { useState } from "react";

interface GeneralTabProps {
  isAdmin: boolean;
  handleSaveThresholds: (thresholdSettings: ThresholdSettings) => void;
  thresholdSettings: ThresholdSettings;
}

export function GeneralTab({
  isAdmin,
  handleSaveThresholds,
  thresholdSettings,
}: GeneralTabProps) {
  const [thresholds, setThresholds] = useState(thresholdSettings);
  return (
    <div>
      {isAdmin && (
        <TabsContent value="general" className="space-y-6">
          <Card className="border-[#0033A0]/20 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-[#0033A0]">
                <TrendingUp className="w-5 h-5" />
                Success Rate Classification
              </CardTitle>
              <p className="text-sm text-muted-foreground mt-2">
                Configure threshold values to classify project success rates
              </p>
            </CardHeader>
            <CardContent className="space-y-8">
              <HighThreshold
                thresholds={thresholds}
                setThresholds={setThresholds}
              />
              <Separator />
              <ModerateThreshold
                thresholds={thresholds}
                setThresholds={setThresholds}
              />
              <Separator />
              <RiskThreshold thresholds={thresholds} />
              <Separator />
              <ConfidenceThreshold
                thresholds={thresholds}
                setThresholds={setThresholds}
              />
              <Separator />
              <SliderPreview thresholdSettings={thresholdSettings} />
              <div className="flex justify-end">
                <Button
                  onClick={() => handleSaveThresholds(thresholdSettings)}
                  className="bg-[#0033A0] hover:bg-[#0033A0]/90"
                >
                  <Save className="w-4 h-4 mr-2" />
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
