import { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Button,
  Input,
} from "@/components/ui";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { FileText, X, Save, Edit, Loader2 } from "lucide-react";
import { ProjectProposal } from "@/types/prediction";
import { useUpdateProjectSummary } from "@/hooks/evaluation/useUpdateProjectSummary";
import { toast } from "sonner";
import { TooltipButton } from "@/components/recommendation/recommendation-card/tooltip/TooltipButton";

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
    const budgetCleaned = formData.budget.replace(/[^0-9.-]+/g, "");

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

    // Edge case: Protect against identical re-submissions saving network load
    const isUnchanged =
      titleTrimmed === selectedProject.title &&
      proponentTrimmed === selectedProject.proponent &&
      sectorTrimmed === selectedProject.sector &&
      budgetCleaned === selectedProject.budget.replace(/[^0-9.-]+/g, "");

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
          <div className="flex items-center gap-2 shrink-0 ml-2">
            <TooltipButton
              tooltip="Edit project summary"
              onClick={handleEditClick}
              className="h-8 w-8 p-0"
            >
              <Edit className="w-4 h-4 text-primary" />
            </TooltipButton>
          </div>
        )}
      </CardHeader>
      <CardContent className="space-y-4 pt-2 grow flex flex-col">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">
            Project Title
          </p>
          {isEditing ? (
            <div className="space-y-1">
              <Input
                name="title"
                value={formData.title}
                onChange={handleChange}
                maxLength={MAX_LENGTHS.title}
                className="h-8"
                autoFocus
              />
              <p className="text-[11px] text-muted-foreground text-right w-full">
                {formData.title.length}/{MAX_LENGTHS.title}
              </p>
            </div>
          ) : (
            <p className="font-medium wrap-break-word">
              {selectedProject.title}
            </p>
          )}
        </div>

        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">
            Proponent
          </p>
          {isEditing ? (
            <div className="space-y-1">
              <Input
                name="proponent"
                value={formData.proponent}
                onChange={handleChange}
                maxLength={MAX_LENGTHS.proponent}
                className="h-8"
              />
              <p className="text-[11px] text-muted-foreground text-right w-full">
                {formData.proponent.length}/{MAX_LENGTHS.proponent}
              </p>
            </div>
          ) : (
            <p className="wrap-break-word">{selectedProject.proponent}</p>
          )}
        </div>

        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">
            Sector
          </p>
          {isEditing ? (
            <div className="space-y-1">
              <Select
                value={formData.sector}
                onValueChange={(val) =>
                  setFormData((prev) => ({ ...prev, sector: val }))
                }
              >
                <SelectTrigger className="h-8">
                  <SelectValue placeholder="Select sector" />
                </SelectTrigger>
                <SelectContent>
                  {MOCK_SECTORS.map((sector) => (
                    <SelectItem key={sector} value={sector}>
                      {sector}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ) : (
            <p className="wrap-break-word">{selectedProject.sector}</p>
          )}
        </div>

        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">
            Budget
          </p>
          {isEditing ? (
            <div className="space-y-1">
              <div className="relative">
                <span className="absolute left-2.5 top-1.5 text-sm text-muted-foreground">
                  ₱
                </span>
                <Input
                  name="budget"
                  value={formData.budget}
                  onChange={handleBudgetChange}
                  maxLength={MAX_LENGTHS.budget}
                  className="h-8 pl-6"
                />
              </div>
              <p className="text-[11px] text-muted-foreground text-right w-full">
                {formData.budget.length}/{MAX_LENGTHS.budget}
              </p>
            </div>
          ) : (
            <p className="wrap-break-word">{selectedProject.budget}</p>
          )}
        </div>

        <div
          className={`pt-4 mt-auto border-t flex items-center justify-between ${
            isEditing ? "border-primary/15" : ""
          }`}
        >
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-1">
              Analysis Date
            </p>
            <p className="text-sm">{formattedAnalysisDate}</p>
          </div>

          {isEditing && (
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                className="h-8 px-3 bg-background/80 hover:bg-accent/60"
                onClick={handleCancelClick}
                disabled={isPending}
              >
                <X className="w-3.5 h-3.5 mr-1.5" />
                Cancel
              </Button>

              <Button
                size="sm"
                variant="default"
                className="h-8 px-3"
                onClick={handleSaveClick}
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
      </CardContent>
    </Card>
  );
}
