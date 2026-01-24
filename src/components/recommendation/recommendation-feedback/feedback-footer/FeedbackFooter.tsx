import React from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Send } from "lucide-react";

interface FeedbackFooterProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onCancel: () => void;
  maxLength?: number;
  placeholder?: string;
}

export function FeedbackFooter({
  value,
  onChange,
  onSubmit,
  onCancel,
  maxLength = 1000,
  placeholder,
}: FeedbackFooterProps) {
  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label
          htmlFor="recommendation-feedback"
          className="text-sm font-medium text-gray-700"
        >
          Additional Comments (Optional)
        </Label>
        <Textarea
          id="recommendation-feedback"
          placeholder={
            placeholder ||
            "Share any additional thoughts, suggestions, or details..."
          }
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={5}
          className="resize-none text-sm"
        />
        <p className="text-xs text-gray-500">
          {value.length}/{maxLength || 1000} characters
        </p>
      </div>

      <div className="flex gap-2">
        <Button
          onClick={onSubmit}
          className="flex-1 bg-primary hover:bg-primary/90"
        >
          <Send className="w-4 h-4 mr-2" />
          Submit Feedback
        </Button>
        <Button onClick={onCancel} variant="outline" className="px-6">
          Cancel
        </Button>
      </div>
    </div>
  );
}
