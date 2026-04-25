import { useState } from "react";
import { Card, CardContent } from "@/components/ui";
import { ProjectProposal } from "@/types/prediction";
import { useUpdateProjectSummary } from "@/hooks/evaluation";
import { toast } from "sonner";
import { InfoCardHeader } from "./InfoCardHeader";
import { InfoCardFooter } from "./InfoCardFooter";
import { InfoCardFields } from "./InfoCardFields";
import { SECTOR_OPTIONS } from "@/constant/ai-prediction";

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

  // Prefer full API instant for real time; date-only analysisDate would parse as UTC midnight
  const formattedAnalysisDate = (() => {
    if (selectedProject.evaluatedAt) {
      const date = new Date(selectedProject.evaluatedAt);
      if (!Number.isNaN(date.getTime())) {
        const dateStr = date.toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        });
        const timeStr = date.toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        });
        return `${dateStr} at ${timeStr}`;
      }
    }
    if (selectedProject.analysisDate) {
      const parts = selectedProject.analysisDate.split("-").map(Number);
      if (
        parts.length === 3 &&
        parts.every((n) => Number.isFinite(n)) &&
        parts[0] !== undefined &&
        parts[1] !== undefined &&
        parts[2] !== undefined
      ) {
        const [y, m, d] = parts;
        const localDate = new Date(y, m - 1, d);
        return localDate.toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        });
      }
    }
    return "N/A";
  })();

  return (
    <Card
      id="prediction-proj-summary"
      className={`lg:col-span-2 border-primary/20 transition-all duration-200 h-full flex flex-col ${
        isEditing ? "ring-2 ring-accent" : ""
      }`}
    >
      <InfoCardHeader isEditing={isEditing} onEditClick={handleEditClick} />
      <CardContent className="space-y-4 pt-2 grow flex flex-col">
        <InfoCardFields
          isEditing={isEditing}
          selectedProject={selectedProject}
          formData={formData}
          maxLengths={MAX_LENGTHS}
          sectors={[...SECTOR_OPTIONS]}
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
