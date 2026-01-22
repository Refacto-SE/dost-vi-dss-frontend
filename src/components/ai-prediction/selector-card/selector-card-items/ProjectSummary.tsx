import { Button, Input, Badge } from "@/components/ui";
import {
  Edit2,
  Building2,
  DollarSign,
  Clock,
  Calendar,
  X,
  Save,
} from "lucide-react";
import { useState } from "react";
import { ProjectProposal } from "@/components/ai-prediction/ProjectContext";
import { getStatus, getStatusColor } from "@/utils/prediction";
import { toast } from "sonner";

interface ProjectSummaryProps {
  selectedProject: ProjectProposal;
  getAnalyzedProjects: () => ProjectProposal[];
  updateProject: (id: string, updates: Partial<ProjectProposal>) => void;
  getSuccessRateColor: (rate: number) => string;
}

export function ProjectSummary({
  selectedProject,
  updateProject,
  getSuccessRateColor,
}: ProjectSummaryProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedValues, setEditedValues] = useState({
    proponent: selectedProject.proponent,
    budget: selectedProject.budget,
    duration: selectedProject.duration,
    submissionDate: selectedProject.submissionDate,
  });

  const handleEdit = () => {
    setEditedValues({
      proponent: selectedProject.proponent,
      budget: selectedProject.budget,
      duration: selectedProject.duration,
      submissionDate: selectedProject.submissionDate,
    });
    setIsEditing(true);
  };

  const handleSave = () => {
    updateProject(selectedProject.id, editedValues);
    setIsEditing(false);
    toast.success("Project details updated successfully");
  };

  const handleCancel = () => {
    setEditedValues({
      proponent: selectedProject.proponent,
      budget: selectedProject.budget,
      duration: selectedProject.duration,
      submissionDate: selectedProject.submissionDate,
    });
    setIsEditing(false);
  };

  return (
    <div className="bg-white/50 rounded-lg p-4 border border-primary/10">
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-semibold text-primary">{selectedProject.title}</h3>
        <div className="flex items-center gap-2">
          <Badge
            variant="static"
            className={getSuccessRateColor(selectedProject.successRate)}
          >
            {selectedProject.successRate}% Success Rate
          </Badge>
          {!isEditing && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleEdit}
              className="h-7 text-xs"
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
                value={editedValues.proponent}
                onChange={(e) =>
                  setEditedValues((prev) => ({
                    ...prev,
                    proponent: e.target.value,
                  }))
                }
                className="h-7 mt-1"
              />
            ) : (
              <p className="font-medium">{selectedProject.proponent}</p>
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
                value={editedValues.duration}
                onChange={(e) =>
                  setEditedValues((prev) => ({
                    ...prev,
                    duration: e.target.value,
                  }))
                }
                className="h-7 mt-1"
              />
            ) : (
              <p className="font-medium">{selectedProject.duration}</p>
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
                value={editedValues.submissionDate}
                onChange={(e) =>
                  setEditedValues((prev) => ({
                    ...prev,
                    submissionDate: e.target.value,
                  }))
                }
                className="h-7 mt-1"
              />
            ) : (
              <p className="font-medium">{selectedProject.submissionDate}</p>
            )}
          </div>
        </div>
      </div>

      {isEditing && (
        <div className="mt-3 pt-3 border-t border-primary/10 flex items-center justify-end gap-2">
          <Button variant="outline" size="sm" onClick={handleCancel}>
            <X className="w-3 h-3 mr-1" />
            Cancel
          </Button>
          <Button
            size="sm"
            onClick={handleSave}
            className="bg-primary hover:bg-primary/90"
          >
            <Save className="w-3 h-3 mr-1" />
            Save Changes
          </Button>
        </div>
      )}

      <div className="mt-3 pt-3 border-t border-primary/10">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Analysis Status:</span>
          <span
            className={`font-medium ${getStatusColor(selectedProject.successRate)}`}
          >
            {getStatus(selectedProject.successRate)}
          </span>
        </div>
      </div>
    </div>
  );
}
