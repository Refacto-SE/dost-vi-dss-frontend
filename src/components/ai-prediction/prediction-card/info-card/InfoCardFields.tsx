import { Input } from "@/components/ui";
import { ProjectProposal } from "@/types/prediction";
import { buildSectorOptions } from "@/utils/prediction";
import { SectorSelect } from "./sector-select/SectorSelect";

function formatBudgetWithDecimals(budget: string): string {
  const numericValue = Number(budget.replace(/[^0-9.]/g, ""));

  if (!Number.isFinite(numericValue)) {
    return budget;
  }

  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(numericValue);
}

interface InfoCardFormData {
  title: string;
  proponent: string;
  sector: string;
  budget: string;
}

interface InfoCardFieldsProps {
  isEditing: boolean;
  selectedProject: ProjectProposal;
  formData: InfoCardFormData;
  maxLengths: {
    title: number;
    proponent: number;
    sector: number;
    budget: number;
  };
  sectors: Array<{
    fullLabel: string;
    shortLabel: string;
    value: string;
  }>;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBudgetChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSectorChange: (value: string) => void;
}

export function InfoCardFields({
  isEditing,
  selectedProject,
  formData,
  maxLengths,
  sectors,
  onChange,
  onBudgetChange,
  onSectorChange,
}: InfoCardFieldsProps) {
  const sectorOptions = buildSectorOptions(sectors, formData.sector);

  return (
    <>
      <div>
        <p className="text-sm font-medium text-muted-foreground mb-1">
          Project Title
        </p>
        {isEditing ? (
          <div className="space-y-1">
            <Input
              id="pred-summary-title-input"
              name="title"
              value={formData.title}
              onChange={onChange}
              maxLength={maxLengths.title}
              className="h-8"
              autoFocus
            />
            <p className="text-[11px] text-muted-foreground text-right w-full">
              {formData.title.length}/{maxLengths.title}
            </p>
          </div>
        ) : (
          <p className="font-medium wrap-break-word">{selectedProject.title}</p>
        )}
      </div>

      <div>
        <p className="text-sm font-medium text-muted-foreground mb-1">
          Proponent
        </p>
        {isEditing ? (
          <div className="space-y-1">
            <Input
              id="pred-summary-proponent-input"
              name="proponent"
              value={formData.proponent}
              onChange={onChange}
              maxLength={maxLengths.proponent}
              className="h-8"
            />
            <p className="text-[11px] text-muted-foreground text-right w-full">
              {formData.proponent.length}/{maxLengths.proponent}
            </p>
          </div>
        ) : (
          <p className="wrap-break-word">{selectedProject.proponent}</p>
        )}
      </div>

      <div>
        <p className="text-sm font-medium text-muted-foreground mb-1">Sector</p>
        {isEditing ? (
          <div id="pred-summary-sector-input" className="space-y-1">
            <SectorSelect
              value={formData.sector}
              options={sectorOptions}
              onChange={onSectorChange}
            />
          </div>
        ) : (
          <p className="wrap-break-word">{selectedProject.sector}</p>
        )}
      </div>

      <div>
        <p className="text-sm font-medium text-muted-foreground mb-1">
          Amount Requested
        </p>
        {isEditing ? (
          <div className="space-y-1">
            <div className="relative">
              <span className="absolute left-2.5 top-1.5 text-sm text-muted-foreground">
                ₱
              </span>
              <Input
                id="pred-summary-budget-input"
                name="budget"
                value={formData.budget}
                onChange={onBudgetChange}
                maxLength={maxLengths.budget}
                className="h-8 pl-6"
              />
            </div>
            <p className="text-[11px] text-muted-foreground text-right w-full">
              {formData.budget.length}/{maxLengths.budget}
            </p>
          </div>
        ) : (
          <p className="wrap-break-word">
            {formatBudgetWithDecimals(selectedProject.budget)}
          </p>
        )}
      </div>
    </>
  );
}
