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
import { SliderPreview, HighThreshold, ModerateThreshold } from "./sliders";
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
    <div id="settings-general-tab">
      {isAdmin && (
        <TabsContent value="general" className="space-y-6">
          <Card className="border-[#0033A0]/20 gap-2 shadow-md flex flex-row min-h-100">
            <div className="w-2/3">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 mt-2 text-[#0033A0]">
                  <TrendingUp className="w-5 h-5" />
                  Success Rate Classification
                </CardTitle>
                <p className="text-sm text-muted-foreground mb-5">
                  Configure threshold values to classify project success rates
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <HighThreshold
                    thresholds={thresholds}
                    setThresholds={setThresholds}
                  />
                  <Separator />
                  <ModerateThreshold
                    thresholds={thresholds}
                    setThresholds={setThresholds}
                  />
                </div>
                <div className="flex justify-center mt-10">
                  <Button
                    onClick={() => handleSaveThresholds(thresholdSettings)}
                    className="bg-[#0033A0] hover:bg-[#0033A0]/90 w-full text-sm px-2 py-1 cursor-pointer"
                  >
                    <Save className="w-4 h-4 mr-1" />
                    Save Threshold Settings
                  </Button>
                </div>
              </CardContent>
            </div>
            <div className="w-1/3">
              <SliderPreview thresholdSettings={thresholdSettings} />
            </div>
          </Card>
        </TabsContent>
      )}
    </div>
  );
}
