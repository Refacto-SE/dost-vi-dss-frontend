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
      className="w-full h-12 bg-primary hover:bg-primary/90 text-white cursor-pointer shadow-lg hover:shadow-xl transition-all"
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
