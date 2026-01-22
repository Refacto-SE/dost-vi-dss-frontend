import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Calendar,
  Building2,
  DollarSign,
  Clock,
  Edit2,
  Save,
  X,
} from "lucide-react";
import { useProject } from "@/components/recommendation/project-context/ProjectContext";
import { toast } from "sonner";

export function ProjectSelector() {
  const {
    selectedProject,
    setSelectedProject,
    getAnalyzedProjects,
    updateProject,
  } = useProject();
  const analyzedProjects = getAnalyzedProjects();

  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editedValues, setEditedValues] = useState({
    proponent: selectedProject.proponent,
    budget: selectedProject.budget,
    duration: selectedProject.duration,
    submissionDate: selectedProject.submissionDate,
  });

  const getSuccessRateColor = (rate: number) => {
    if (rate >= 80) return "bg-green-100 text-green-700 border-green-200";
    if (rate >= 60) return "bg-yellow-100 text-yellow-700 border-yellow-200";
    if (rate >= 40) return "bg-orange-100 text-orange-700 border-orange-200";
    return "bg-red-100 text-red-700 border-red-200";
  };

  const getStatusColor = (rate: number) => {
    if (rate >= 80) return "text-green-600";
    if (rate >= 60) return "text-yellow-600";
    if (rate >= 40) return "text-orange-600";
    return "text-red-600";
  };

  const handleEdit = () => {
    setEditedValues({
      proponent: selectedProject.proponent,
      budget: selectedProject.budget,
      duration: selectedProject.duration,
      submissionDate: selectedProject.submissionDate,
    });
    setIsEditing(true);
  };

  const handleSave = async () => {
    if (isSaving) return;
    setIsSaving(true);

    const savePromise = new Promise<void>((resolve) =>
      setTimeout(resolve, 1500)
    );

    toast.promise(savePromise, {
      loading: "Saving project changes...",
      success: "Project updated successfully.",
      error: "Error saving project changes",
    });

    try {
      await savePromise;
      updateProject(selectedProject.id, editedValues);
      setIsEditing(false);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    if (isSaving) return;
    setEditedValues({
      proponent: selectedProject.proponent,
      budget: selectedProject.budget,
      duration: selectedProject.duration,
      submissionDate: selectedProject.submissionDate,
    });
    setIsEditing(false);
  };

  return (
    <Card className="bg-white border-primary/20">
      <CardContent className="p-6">
        <div className="space-y-4">
          <div>
            <label className=" text-gray-600 text-sm font-medium mb-2 block -mt-8">
              Select Project Proposal to Analyze
            </label>
            <Select
              value={selectedProject.id}
              onValueChange={(value) => {
                const project = analyzedProjects.find((p) => p.id === value);
                if (project) setSelectedProject(project);
              }}
              disabled={isSaving}
            >
              <SelectTrigger className="bg-sky-50 w-full shadow-sm border-primary/20">
                <SelectValue placeholder="Choose a project proposal..." />
              </SelectTrigger>
              <SelectContent className="bg-sky-50 border-primary/20">
                {analyzedProjects.map((project) => (
                  <SelectItem
                    key={project.id}
                    value={project.id}
                    className="focus:bg-white focus:text-primary/80"
                  >
                    <div className=" flex items-center justify-between w-full">
                      <div className="flex flex-col">
                        <span className="font-medium">{project.title}</span>
                        <span className="text-xs text-muted-foreground">
                          {project.proponent} • {project.submissionDate}
                        </span>
                      </div>
                      <Badge
                        variant="outline"
                        className={`ml-2 ${getSuccessRateColor(project.successRate)}`}
                      >
                        {project.successRate}%
                      </Badge>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Selected Project Summary */}
          <div className="bg-sky-50 rounded-lg p-4 border border-primary/20 relative">
            {isSaving && (
              <div className="absolute inset-0 z-10 rounded-lg bg-white/70 backdrop-blur-sm flex items-center justify-center">
                <div className="text-sm font-medium text-gray-700">
                  Saving changes...
                </div>
              </div>
            )}
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-primary">
                {selectedProject.title}
              </h3>
              <div className="flex items-center gap-2">
                <Badge
                  variant="outline"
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
                      value={editedValues.proponent}
                      disabled={isSaving}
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
                      value={editedValues.duration}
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
                    <p className="font-medium">
                      {selectedProject.submissionDate}
                    </p>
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
                  className={`font-medium ${getStatusColor(selectedProject.successRate)}`}
                >
                  {selectedProject.successRate >= 70
                    ? "Likely Successful"
                    : selectedProject.successRate >= 40
                      ? "Moderate Risk"
                      : "High Risk - Likely to Fail"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
