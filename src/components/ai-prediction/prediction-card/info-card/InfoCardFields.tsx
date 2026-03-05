import { Input } from "@/components/ui";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ProjectProposal } from "@/types/prediction";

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
  const normalizedSectorValue = formData.sector.trim();
  const hasMatchingSector = sectors.some(
    (sectorOption) => sectorOption.value === normalizedSectorValue
  );
  const fallbackSectorOption =
    normalizedSectorValue && !hasMatchingSector
      ? {
          value: normalizedSectorValue,
          fullLabel: normalizedSectorValue,
          shortLabel:
            normalizedSectorValue.length > 28
              ? `${normalizedSectorValue.slice(0, 28)}...`
              : normalizedSectorValue,
        }
      : null;

  const sectorOptions = fallbackSectorOption
    ? [fallbackSectorOption, ...sectors]
    : sectors;
  const selectedSectorOption = sectorOptions.find(
    (sectorOption) => sectorOption.value === normalizedSectorValue
  );

  return (
    <>
      <div>
        <p className="text-sm font-medium text-muted-foreground mb-1">
          Project Title
        </p>
        {isEditing ? (
          <div className="space-y-1">
            <Input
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
          <div className="space-y-1">
            <TooltipProvider>
              <Select value={formData.sector} onValueChange={onSectorChange}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <SelectTrigger className="h-8">
                      <SelectValue placeholder="Select sector" />
                    </SelectTrigger>
                  </TooltipTrigger>
                  {selectedSectorOption &&
                    selectedSectorOption.fullLabel !==
                      selectedSectorOption.shortLabel && (
                      <TooltipContent>
                        <p>{selectedSectorOption.fullLabel}</p>
                      </TooltipContent>
                    )}
                </Tooltip>
                <SelectContent className="max-h-60 overflow-y-auto">
                  {sectorOptions.map((sectorOption) => (
                    <SelectItem
                      key={sectorOption.value}
                      value={sectorOption.value}
                    >
                      {sectorOption.fullLabel !== sectorOption.shortLabel ? (
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <span className="block truncate">
                              {sectorOption.shortLabel}
                            </span>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>{sectorOption.fullLabel}</p>
                          </TooltipContent>
                        </Tooltip>
                      ) : (
                        sectorOption.shortLabel
                      )}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </TooltipProvider>
          </div>
        ) : (
          <p className="wrap-break-word">{selectedProject.sector}</p>
        )}
      </div>

      <div>
        <p className="text-sm font-medium text-muted-foreground mb-1">Budget</p>
        {isEditing ? (
          <div className="space-y-1">
            <div className="relative">
              <span className="absolute left-2.5 top-1.5 text-sm text-muted-foreground">
                ₱
              </span>
              <Input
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
          <p className="wrap-break-word">{selectedProject.budget}</p>
        )}
      </div>
    </>
  );
}
