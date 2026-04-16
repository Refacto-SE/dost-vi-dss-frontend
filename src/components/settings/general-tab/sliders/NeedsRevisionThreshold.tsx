import { Badge, Label } from "@/components/ui";
import { ThresholdSettings } from "@/types/settings";
import { AlertCircle } from "lucide-react";

interface NeedsRevisionThresholdProps {
  thresholds: ThresholdSettings;
}

export function NeedsRevisionThreshold({
  thresholds,
}: NeedsRevisionThresholdProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <Label className="text-base font-semibold flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#CE1126]"></div>
            Needs Revision Threshold
          </Label>
          <p className="text-sm text-muted-foreground">
            Projects with success rate below {thresholds.atRiskMin}% need
            revision
          </p>
        </div>
        <Badge className="bg-[#CE1126]/10 text-[#CE1126] hover:bg-[#CE1126]/10 text-lg px-4 py-1">
          &lt; {thresholds.atRiskMin}%
        </Badge>
      </div>
      <div className="p-4 bg-[#CE1126]/5 rounded-lg border border-[#CE1126]/20">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-[#CE1126] flex-shrink-0 mt-0.5" />
          <div className="text-sm text-[#CE1126]">
            <p className="font-medium">Automatic Classification</p>
            <p className="mt-1">
              Projects below the at-risk minimum are tagged as Needs Revision
              and require major updates before re-evaluation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
