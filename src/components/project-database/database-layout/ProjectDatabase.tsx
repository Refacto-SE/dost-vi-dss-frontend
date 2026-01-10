import React, { useState } from "react";
import { Database } from "lucide-react";
import {
  Project,
  ProjectClassification,
  SimpleDatabasePageProps,
  ConfirmDialogState,
} from "../../../types/project-database/project.type";
import { mockProjectsData } from "../data/mockProjects";
import { classificationLabels } from "@/utils/project-database";
import { SearchCard } from "../search-project";
import { SummaryCards } from "../summary-cards";
import { ProjectList } from "../project-list";
export function SimpleDatabasePage({ onNavigate }: SimpleDatabasePageProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [projects, setProjects] = useState<Project[]>(mockProjectsData);
  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialogState | null>(
    null
  );

  const handleClassificationSelect = (
    projectId: number,
    projectTitle: string,
    newClassification: ProjectClassification
  ) => {
    // If trying to change from ongoing to a final status, show confirmation
    if (newClassification !== "ongoing") {
      setConfirmDialog({
        open: true,
        projectId,
        projectTitle,
        newClassification,
      });
    }
  };

  const confirmClassificationChange = () => {
    if (!confirmDialog) return;

    setProjects((prev) =>
      prev.map((p) =>
        p.id === confirmDialog.projectId
          ? { ...p, classification: confirmDialog.newClassification }
          : p
      )
    );

    // Use classificationLabels if needed for notifications/logging
    const label = classificationLabels[confirmDialog.newClassification];
    console.log(`Project classification changed to: ${label}`);

    setConfirmDialog(null);
  };

  const cancelClassificationChange = () => {
    setConfirmDialog(null);
  };

  const filteredProjects = projects.filter(
    (project) =>
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.sector.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleClearSearch = () => {
    setSearchTerm("");
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-2 mt-10">
          <Database className="w-6 h-6 text-[#0033A0]" />
          <h1 className="text-4xl font-bold text-[#0033A0]">
            Projects Database
          </h1>
        </div>
        <p className="text-muted-foreground">
          View and manage all project proposals with their evaluation status
        </p>
      </div>

      <SearchCard searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      <SummaryCards projects={filteredProjects} />

      <ProjectList
        projects={filteredProjects}
        onClassificationSelect={handleClassificationSelect}
        onNavigate={onNavigate}
        onClearSearch={handleClearSearch}
      />
    </div>
  );
}
