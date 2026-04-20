import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface EditableFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: "input" | "textarea" | "select";
  options?: readonly (string | { label: string; value: string })[];
  rows?: number;
  maxLength?: number;
  inputClassName?: string;
}

export function EditableField({
  label,
  value,
  onChange,
  type = "input",
  options,
  rows = 2,
  maxLength,
  inputClassName = "",
}: EditableFieldProps) {
  const shouldShowCounter =
    typeof maxLength === "number" && (type === "input" || type === "textarea");

  const normalizedOptions =
    options?.map((option) =>
      typeof option === "string"
        ? {
            label: option.charAt(0).toUpperCase() + option.slice(1),
            value: option,
          }
        : option
    ) ?? [];

  return (
    <div className="space-y-1.5 min-w-0 max-w-full">
      <Label className="text-xs font-medium text-muted-foreground">
        {label}
      </Label>
      {type === "textarea" ? (
        <Textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={rows}
          maxLength={maxLength}
          className={`text-sm min-w-0 max-w-full resize-y bg-background/90 border-border/80 focus-visible:ring-1 focus-visible:ring-primary/40 touch-manipulation ${inputClassName}`}
        />
      ) : type === "select" && options ? (
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full min-h-11 h-11 sm:h-9 sm:min-h-0 text-sm border border-border/80 bg-background/90 px-3 rounded-md focus:outline-none focus:ring-1 focus:ring-primary/40 touch-manipulation"
        >
          {normalizedOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          maxLength={maxLength}
          className={`min-h-11 h-11 sm:h-9 sm:min-h-0 min-w-0 max-w-full text-sm bg-background/90 border-border/80 focus-visible:ring-1 focus-visible:ring-primary/40 touch-manipulation ${inputClassName}`}
        />
      )}
      {shouldShowCounter && (
        <p className="text-[11px] text-muted-foreground text-right">
          {value.length}/{maxLength}
        </p>
      )}
    </div>
  );
}
