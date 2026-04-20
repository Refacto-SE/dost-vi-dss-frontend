import { Button } from "@/components/ui/button";
import { Brain, Loader2 } from "lucide-react";

interface UploadSubmitButtonProps {
  isProcessing: boolean;
  uploadStep: "idle" | "uploading" | "evaluating" | "success" | "error";
  hasFileErrors?: boolean;
}

export function UploadSubmitButton({
  isProcessing,
  uploadStep,
  hasFileErrors = false,
}: UploadSubmitButtonProps) {
  return (
    <Button
      type="submit"
      data-tour="upload-submit"
      className="h-12 min-h-12 w-full cursor-pointer touch-manipulation whitespace-normal bg-primary px-4 text-white shadow-sm transition-all duration-200 hover:bg-primary/90 hover:shadow-md sm:whitespace-nowrap"
      size="lg"
      disabled={isProcessing || uploadStep === "success" || hasFileErrors}
    >
      {isProcessing ? (
        <>
          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
          {uploadStep === "uploading" ? "Uploading..." : "Evaluating..."}
        </>
      ) : (
        <>
          <Brain className="w-5 h-5 mr-2" />
          Submit for AI Analysis
        </>
      )}
    </Button>
  );
}
