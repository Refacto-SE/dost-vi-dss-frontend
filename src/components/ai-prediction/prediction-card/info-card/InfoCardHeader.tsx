import { CardHeader, CardTitle } from "@/components/ui";
import { Badge } from "@/components/ui/badge";
import { Edit, FileText } from "lucide-react";
import { TooltipButton } from "@/components/recommendation/recommendation-card";

interface InfoCardHeaderProps {
  isEditing: boolean;
  onEditClick: (e: React.MouseEvent) => void;
}

export function InfoCardHeader({
  isEditing,
  onEditClick,
}: InfoCardHeaderProps) {
  return (
    <CardHeader className="flex flex-row items-start justify-between pb-2">
      <div className="flex items-center gap-2 border-none">
        <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
          <FileText className="w-4 h-4 text-blue-600" />
        </div>
        <div className="flex items-center gap-2">
          <CardTitle className="text-lg">Project Summary</CardTitle>
          {isEditing && (
            <Badge
              variant="secondary"
              className="text-[11px] font-medium text-primary"
            >
              Editing
            </Badge>
          )}
        </div>
      </div>
      {!isEditing && (
        <div
          id="pred-edit-summary"
          className="flex items-center gap-2 shrink-0 ml-2"
        >
          <TooltipButton
            tooltip="Edit project summary"
            onClick={onEditClick}
            className="h-8 w-8 p-0 cursor-pointer"
          >
            <Edit className="w-4 h-4 text-primary" />
          </TooltipButton>
        </div>
      )}
    </CardHeader>
  );
}
