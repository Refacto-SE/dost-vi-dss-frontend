"use client";
import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ProjectSelectDropdown } from "@/components/project-selector/project-selector/selector-dropdown";
import { ProjectSummaryCard } from "@/components/project-selector/project-selector/summary-card";
import { useProject } from "@/components/project-selector/project-context/ProjectContext";
import { toast } from "sonner";

export function ProjectSelector() {
  const { selectedProject, updateProject } = useProject();
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editedValues, setEditedValues] = useState({
    proponent: selectedProject.proponent,
    budget: selectedProject.budget,
    duration_months: selectedProject.duration_months,
    evaluation_date: selectedProject.evaluation_date,
  });

  const handleEdit = () => {
    setEditedValues({
      proponent: selectedProject.proponent,
      budget: selectedProject.budget,
      duration_months: selectedProject.duration_months,
      evaluation_date: selectedProject.evaluation_date,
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
      updateProject(selectedProject.project_id, editedValues);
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
      duration_months: selectedProject.duration_months,
      evaluation_date: selectedProject.evaluation_date,
    });
    setIsEditing(false);
  };

  return (
    <Card className="bg-linear-to-r from-blue-50 to-red-50 border-blue/20">
      <CardContent className="p-6">
        <div className="space-y-4">
          <ProjectSelectDropdown isSaving={isSaving} />
          <ProjectSummaryCard
            isEditing={isEditing}
            isSaving={isSaving}
            editedValues={editedValues}
            setEditedValues={setEditedValues}
            handleEdit={handleEdit}
            handleSave={handleSave}
            handleCancel={handleCancel}
            selectedProject={selectedProject}
          />
        </div>
      </CardContent>
    </Card>
  );
}
