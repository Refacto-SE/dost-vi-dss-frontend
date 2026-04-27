import { Button } from "@/components/ui";
import { Loader2, Save, X } from "lucide-react";

interface InfoCardFooterProps {
  isEditing: boolean;
  isPending: boolean;
  formattedAnalysisDate: string;
  onCancelClick: (e: React.MouseEvent) => void;
  onSaveClick: (e: React.MouseEvent) => void;
}

export function InfoCardFooter({
  isEditing,
  isPending,
  formattedAnalysisDate,
  onCancelClick,
  onSaveClick,
}: InfoCardFooterProps) {
  return (
    <div
      className={`pt-4 mt-auto border-t flex items-center justify-between ${
        isEditing ? "border-primary/15" : ""
      }`}
    >
      {!isEditing && (
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">
            Analysis Date
          </p>
          <p className="text-sm">{formattedAnalysisDate}</p>
        </div>
      )}

      {isEditing && (
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            className="h-8 px-3 bg-background/80 hover:bg-accent/60 cursor-pointer"
            onClick={onCancelClick}
            disabled={isPending}
          >
            <X className="w-3.5 h-3.5 mr-1.5" />
            Cancel
          </Button>

          <Button
            size="sm"
            variant="default"
            className="h-8 px-3 cursor-pointer"
            onClick={onSaveClick}
            disabled={isPending}
          >
            {isPending ? (
              <>
                <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="w-3.5 h-3.5 mr-1.5" />
                Save
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  );
}
