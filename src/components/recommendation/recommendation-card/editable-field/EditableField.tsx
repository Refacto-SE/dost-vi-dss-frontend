import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface EditableFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: "input" | "textarea" | "select";
  options?: readonly string[];
  rows?: number;
  inputClassName?: string;
}

export function EditableField({
  label,
  value,
  onChange,
  type = "input",
  options,
  rows = 2,
  inputClassName = "",
}: EditableFieldProps) {
  return (
    <div>
      <Label className="text-xs text-muted-foreground mb-1">{label}</Label>
      {type === "textarea" ? (
        <Textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={rows}
          className={`text-sm resize-none ${inputClassName}`}
        />
      ) : type === "select" && options ? (
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full h-8 text-sm border border-input bg-background px-3 py-1 rounded-md"
        >
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt.charAt(0).toUpperCase() + opt.slice(1)}
            </option>
          ))}
        </select>
      ) : (
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`h-8 text-sm ${inputClassName}`}
        />
      )}
    </div>
  );
}
