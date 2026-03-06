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
import { SectorOption } from "@/utils/prediction";

interface SectorSelectProps {
  value: string;
  options: SectorOption[];
  onChange: (value: string) => void;
}

export function SectorSelect({ value, options, onChange }: SectorSelectProps) {
  const selected = options.find((option) => option.value === value);
  const selectedIsShortened =
    selected && selected.fullLabel !== selected.shortLabel;

  return (
    <TooltipProvider>
      <Select value={value} onValueChange={onChange}>
        <Tooltip>
          <TooltipTrigger asChild>
            <SelectTrigger className="h-8">
              <SelectValue placeholder="Select sector" />
            </SelectTrigger>
          </TooltipTrigger>
          {selectedIsShortened && (
            <TooltipContent>
              <p>{selected.fullLabel}</p>
            </TooltipContent>
          )}
        </Tooltip>

        <SelectContent className="max-h-60 overflow-y-auto">
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.fullLabel !== option.shortLabel ? (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span className="block truncate">{option.shortLabel}</span>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{option.fullLabel}</p>
                  </TooltipContent>
                </Tooltip>
              ) : (
                option.shortLabel
              )}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </TooltipProvider>
  );
}
