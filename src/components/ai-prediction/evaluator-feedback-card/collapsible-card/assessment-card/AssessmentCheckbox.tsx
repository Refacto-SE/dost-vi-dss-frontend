import { Input, Checkbox } from "@/components/ui";

interface AssessmentOptionsProps {
  id: string;
  label: string;
}

interface AssessmentCheckboxProps {
  title?: string;
  options: AssessmentOptionsProps[];
  assessmentReasons: string[];
  handleReasonToggle: (reason: string) => void;
  otherReason?: string;
  setOtherReason?: (val: string) => void;
}

export function AssessmentCheckbox({
  title,
  options,
  assessmentReasons,
  handleReasonToggle,
  otherReason,
  setOtherReason,
}: AssessmentCheckboxProps) {
  return (
    <div className="space-y-2">
      {title && (
        <p className="text-xs font-medium text-[#0033A0] uppercase tracking-wide">
          {title}
        </p>
      )}
      <div className="space-y-2 pl-1">
        {options.map((opt) => (
          <div key={opt.id} className="flex items-start gap-2">
            <Checkbox
              id={opt.id}
              checked={assessmentReasons.includes(opt.id)}
              onCheckedChange={() => handleReasonToggle(opt.id)}
            />
            <label
              htmlFor={opt.label}
              className="text-sm cursor-pointer leading-tight"
            >
              {opt.label}
            </label>
          </div>
        ))}

        {setOtherReason && (
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <Checkbox
                id="reason-others"
                checked={assessmentReasons.includes("others")}
                onCheckedChange={() => handleReasonToggle("others")}
              />
              <label
                htmlFor="reason-others"
                className="text-sm cursor-pointer leading-tight font-medium"
              >
                Others (please specify):
              </label>
            </div>
            {assessmentReasons.includes("others") && (
              <Input
                placeholder="Specify other reason..."
                value={otherReason}
                onChange={(e) => setOtherReason(e.target.value)}
                className="text-sm ml-6"
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
