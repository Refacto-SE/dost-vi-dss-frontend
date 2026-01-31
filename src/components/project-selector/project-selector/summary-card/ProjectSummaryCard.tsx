import { Button, Input, Badge } from "@/components/ui";
import {
  Calendar,
  Building2,
  DollarSign,
  Clock,
  Edit2,
  Save,
  X,
} from "lucide-react";
import { getStatusColor, getSuccessRateColor } from "@/utils/prediction";
import { useProject } from "@/components/project-selector/project-context/ProjectContext";
import { Proponent } from "@/types/prediction";

interface ProjectSummaryCardProps {
  isEditing: boolean;
  isSaving: boolean;
  editedValues: {
    proponent: Proponent;
    budget: string;
    duration_months: string;
    evaluation_date: string;
  };
  setEditedValues: React.Dispatch<
    React.SetStateAction<{
      proponent: Proponent;
      budget: string;
      duration_months: string;
      evaluation_date: string;
    }>
  >;
  handleEdit: () => void;
  handleSave: () => void;
  handleCancel: () => void;
}

export function ProjectSummaryCard({
  isEditing,
  isSaving,
  editedValues,
  setEditedValues,
  handleEdit,
  handleSave,
  handleCancel,
}: ProjectSummaryCardProps) {
  const { selectedProject } = useProject();

  return (
    <div className="bg-white rounded-lg p-4 border border-primary/20 relative">
      {isSaving && (
        <div className="absolute inset-0 z-10 rounded-lg bg-white/70 backdrop-blur-sm flex items-center justify-center">
          <div className="text-sm font-medium text-gray-700">
            Saving changes...
          </div>
        </div>
      )}
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-primary">
          {selectedProject.project_title}
        </h3>
        <div className="flex items-center gap-2">
          <Badge
            variant="outline"
            className={getSuccessRateColor(
              selectedProject.predicted_success_rate
            )}
          >
            {selectedProject.predicted_success_rate}% Success Rate
          </Badge>
          {!isEditing && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleEdit}
              className="h-7 text-xs"
              disabled={isSaving}
            >
              <Edit2 className="w-3 h-3 mr-1" />
              Edit
            </Button>
          )}
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
        <div className="flex items-center gap-2">
          <Building2 className="w-4 h-4 text-muted-foreground shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-muted-foreground">Proponent</p>
            {isEditing ? (
              <Input
                value={editedValues.proponent.name}
                disabled={isSaving}
                onChange={(e) =>
                  setEditedValues((prev) => ({
                    ...prev,
                    proponent: { ...prev.proponent, name: e.target.value },
                  }))
                }
                className="h-7 mt-1"
              />
            ) : (
              <p className="font-medium">{selectedProject.proponent.name}</p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-muted-foreground shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-muted-foreground">Budget</p>
            {isEditing ? (
              <Input
                value={editedValues.budget}
                disabled={isSaving}
                onChange={(e) =>
                  setEditedValues((prev) => ({
                    ...prev,
                    budget: e.target.value,
                  }))
                }
                className="h-7 mt-1"
              />
            ) : (
              <p className="font-medium">{selectedProject.budget}</p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-muted-foreground shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-muted-foreground">Duration</p>
            {isEditing ? (
              <Input
                value={editedValues.duration_months}
                disabled={isSaving}
                onChange={(e) =>
                  setEditedValues((prev) => ({
                    ...prev,
                    duration: e.target.value,
                  }))
                }
                className="h-7 mt-1"
              />
            ) : (
              <p className="font-medium">{selectedProject.duration_months}</p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-muted-foreground shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-muted-foreground">Submitted</p>
            {isEditing ? (
              <Input
                type="date"
                value={editedValues.evaluation_date}
                disabled={isSaving}
                onChange={(e) =>
                  setEditedValues((prev) => ({
                    ...prev,
                    submissionDate: e.target.value,
                  }))
                }
                className="h-7 mt-1"
              />
            ) : (
              <p className="font-medium">{selectedProject.evaluation_date}</p>
            )}
          </div>
        </div>
      </div>
      {isEditing && (
        <div className="mt-3 pt-3 border-t border-primary/10 flex items-center justify-end gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleCancel}
            disabled={isSaving}
          >
            <X className="w-3 h-3 mr-1" />
            Cancel
          </Button>
          <Button
            size="sm"
            onClick={handleSave}
            className="bg-primary hover:bg-primary/90"
            disabled={isSaving}
          >
            <Save className="w-3 h-3 mr-1" />
            {isSaving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      )}

      <div className="mt-3 pt-3 border-t border-primary/10">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Analysis Status:</span>
          <span
            className={`font-medium ${getStatusColor(selectedProject.predicted_success_rate)}`}
          >
            {selectedProject.predicted_success_rate >= 70
              ? "Likely Successful"
              : selectedProject.predicted_success_rate >= 40
                ? "Moderate Risk"
                : "High Risk - Likely to Fail"}
          </span>
        </div>
      </div>
    </div>
  );
}
