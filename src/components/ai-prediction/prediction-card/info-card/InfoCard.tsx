import { useState } from "react";
import { Card, CardContent } from "@/components/ui";
import { ProjectProposal } from "@/types/prediction";
import { useUpdateProjectSummary } from "@/hooks/evaluation";
import { toast } from "sonner";
import { InfoCardHeader } from "./InfoCardHeader";
import { InfoCardFooter } from "./InfoCardFooter";
import { InfoCardFields } from "./InfoCardFields";

const MOCK_SECTORS = [
  "Agriculture",
  "Technology",
  "Health",
  "Education",
  "Infrastructure",
  "Energy",
];

interface ProjectInfoProps {
  selectedProject: ProjectProposal;
}

const MAX_LENGTHS = {
  title: 100,
  proponent: 100,
  sector: 50,
  budget: 50,
};

export function ProjectInfo({ selectedProject }: ProjectInfoProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    title: selectedProject.title,
    proponent: selectedProject.proponent,
    sector: selectedProject.sector,
    budget: selectedProject.budget,
  });

  const { mutate: updateSummary, isPending } = useUpdateProjectSummary();

  const handleEditClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFormData({
      title: selectedProject.title,
      proponent: selectedProject.proponent,
      sector: selectedProject.sector,
      budget: selectedProject.budget.replace(/[^0-9.]/g, ""),
    });
    setIsEditing(true);
  };

  const handleCancelClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsEditing(false);
  };

  const handleSaveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isPending) return;

    // Validate empty fields
    const titleTrimmed = formData.title.trim();
    const proponentTrimmed = formData.proponent.trim();
    const sectorTrimmed = formData.sector.trim();
    const budgetCleaned = formData.budget.replace(/[^0-9.]+/g, "");

    if (!titleTrimmed) {
      toast.error("Project Title is required");
      return;
    }
    if (!proponentTrimmed) {
      toast.error("Proponent is required");
      return;
    }
    if (!sectorTrimmed) {
      toast.error("Sector is required");
      return;
    }
    if (!budgetCleaned) {
      toast.error("Budget is required");
      return;
    }
    if (!/^\d+(\.\d+)?$/.test(budgetCleaned)) {
      toast.error("Budget must be a valid non-negative number");
      return;
    }
    const parsedBudget = Number(budgetCleaned);
    if (!Number.isFinite(parsedBudget) || parsedBudget < 0) {
      toast.error("Budget must be a valid non-negative number");
      return;
    }

    // Edge case: Protect against identical re-submissions saving network load
    const isUnchanged =
      titleTrimmed === selectedProject.title &&
      proponentTrimmed === selectedProject.proponent &&
      sectorTrimmed === selectedProject.sector &&
      budgetCleaned === selectedProject.budget.replace(/[^0-9.]+/g, "");

    if (isUnchanged) {
      toast.info("No changes detected");
      setIsEditing(false);
      return;
    }

    const payload = {
      project_title: titleTrimmed,
      proponent_name: proponentTrimmed,
      sector: sectorTrimmed,
      budget: budgetCleaned,
    };

    updateSummary(
      {
        projectId: selectedProject.id,
        payload,
      },
      {
        onSuccess: () => {
          setIsEditing(false);
          toast.success("Project summary updated successfully");
        },
        onError: (error) => {
          toast.error(
            error.response?.data?.message || "Failed to update project summary"
          );
        },
      }
    );
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBudgetChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^0-9.]/g, "");
    setFormData((prev) => ({ ...prev, budget: val }));
  };

  // Helper to nicely format display date
  const formattedAnalysisDate = selectedProject.analysisDate
    ? new Date(selectedProject.analysisDate).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "N/A";

  return (
    <Card
      className={`lg:col-span-2 border-primary/20 transition-all duration-200 h-full flex flex-col ${
        isEditing ? "ring-2 ring-accent" : ""
      } relative`}
    >
      {isPending && (
        <div className="absolute inset-0 z-10 rounded-lg bg-white/70 backdrop-blur-sm flex items-center justify-center">
          <div className="text-sm font-medium text-gray-700">
            Saving changes...
          </div>
        </div>
      )}
      <InfoCardHeader isEditing={isEditing} onEditClick={handleEditClick} />
      <CardContent className="space-y-4 pt-2 grow flex flex-col">
        <InfoCardFields
          isEditing={isEditing}
          selectedProject={selectedProject}
          formData={formData}
          maxLengths={MAX_LENGTHS}
          sectors={MOCK_SECTORS}
          onChange={handleChange}
          onBudgetChange={handleBudgetChange}
          onSectorChange={(val) =>
            setFormData((prev) => ({ ...prev, sector: val }))
          }
        />

        <InfoCardFooter
          isEditing={isEditing}
          isPending={isPending}
          formattedAnalysisDate={formattedAnalysisDate}
          onCancelClick={handleCancelClick}
          onSaveClick={handleSaveClick}
        />
      </CardContent>
    </Card>
  );
}
