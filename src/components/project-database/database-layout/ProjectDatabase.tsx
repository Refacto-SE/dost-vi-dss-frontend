import React, { useState } from "react";
import { Database } from "lucide-react";
import {
  Project,
  ProjectClassification,
  SimpleDatabasePageProps,
  ConfirmDialogState,
} from "../../../types/project-database/project.type";
import { mockProjectsData } from "../../../data/mockProjects";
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

    const label = classificationLabels[confirmDialog.newClassification];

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
    <div className="space-y-6 w-full max-w-full">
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

      {confirmDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md mx-4 shadow-xl">
            <h3 className="text-lg font-semibold mb-2">
              Confirm Classification Change
            </h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to change{" "}
              <strong>&quot;{confirmDialog.projectTitle}&quot;</strong> to{" "}
              <strong>
                {classificationLabels[confirmDialog.newClassification]}
              </strong>
              ?
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={cancelClassificationChange}
                className="px-4 py-2 text-white bg-red-500 hover:bg-red-300 rounded-md transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmClassificationChange}
                className="px-4 py-2 bg-[#0033A0] text-white rounded-md hover:bg-blue-300 transition-colors"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
