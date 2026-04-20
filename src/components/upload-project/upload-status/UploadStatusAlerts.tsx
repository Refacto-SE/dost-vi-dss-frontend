import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Loader2,
  CheckCircle2,
  AlertCircle,
  FileText,
  Sparkles,
  Upload,
  Brain,
} from "lucide-react";
import type { UploadStepInfo } from "./types";
import {
  ESTIMATED_EVALUATION_DURATION,
  LONG_WAIT_MESSAGE,
} from "./progress-config";

interface UploadStatusAlertsProps {
  uploadStepInfo: UploadStepInfo;
  error: string;
  isTimeoutError?: boolean;
  isProcessing: boolean;
  fileNames?: {
    proposal?: string;
    tna?: string;
  };
}

export function UploadStatusAlerts({
  uploadStepInfo,
  error,
  isTimeoutError = false,
  isProcessing,
  fileNames,
}: UploadStatusAlertsProps) {
  const isEvaluating = uploadStepInfo.step === "evaluating";

  return (
    <>
      {/* Progress Indicator - Improved UX */}
      {isProcessing && (
        <div
          className={`min-w-0 rounded-lg border border-blue-200 bg-blue-50/65 shadow-sm animate-in fade-in-50 duration-300 ${isEvaluating ? "space-y-3 p-4" : "space-y-4 p-5"}`}
        >
          <div className="flex min-w-0 items-start gap-3">
            {uploadStepInfo.step === "uploading" ? (
              <Upload className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
            ) : (
              <Brain className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
            )}
            <span className="min-w-0 flex-1 font-semibold leading-snug wrap-break-word text-blue-900">
              {uploadStepInfo.message}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <Progress
              value={uploadStepInfo.progress}
              className="h-2.5 bg-blue-200"
            />
            <div className="flex justify-between items-center text-xs">
              <span className="text-blue-700 font-medium">
                {uploadStepInfo.progress}% Complete
              </span>
              <Loader2 className="w-4 h-4 text-blue-600 animate-spin" />
            </div>
          </div>

          {/* Contextual Information */}
          <div className="pt-2 space-y-2">
            {uploadStepInfo.step === "uploading" && fileNames && (
              <div className="text-sm text-blue-800 space-y-1">
                <p className="font-medium flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Uploading your files...
                </p>
                <ul className="ml-4 list-inside list-disc space-y-1 text-xs leading-snug wrap-break-word text-blue-700 sm:ml-6">
                  {fileNames.proposal && <li>{fileNames.proposal}</li>}
                  {fileNames.tna && <li>{fileNames.tna}</li>}
                </ul>
              </div>
            )}
            {isEvaluating && (
              <div className="text-sm text-blue-800 space-y-2">
                <p className="font-semibold flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  AI Analysis in Progress
                </p>
                <p className="text-xs text-blue-700 leading-relaxed">
                  {uploadStepInfo.message === LONG_WAIT_MESSAGE
                    ? "Processing is taking a bit longer than usual, but your evaluation is still running safely in the background."
                    : "Reviewing proposal content, feasibility, and recommendations for your project."}
                </p>
                <p className="text-xs text-blue-700 font-medium">
                  Typical processing time: {ESTIMATED_EVALUATION_DURATION}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Success Message - Enhanced */}
      {uploadStepInfo.step === "success" && (
        <Alert className="min-w-0 border-green-300 bg-green-50/80 shadow-sm animate-in fade-in-50 zoom-in-95 duration-300">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-green-600" />
          <AlertDescription className="min-w-0 font-medium text-green-900">
            <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
              <span className="min-w-0 flex-1 leading-snug wrap-break-word">
                {uploadStepInfo.message}
              </span>
              <Sparkles className="h-4 w-4 shrink-0 text-green-600 animate-pulse" />
            </div>
          </AlertDescription>
        </Alert>
      )}

      {/* Error Message - More Actionable */}
      {error && !isProcessing && uploadStepInfo.step !== "success" && (
        <Alert className="min-w-0 border-red-300 bg-red-50/80 shadow-sm animate-in fade-in-50 duration-300">
          <AlertCircle className="h-5 w-5 shrink-0 text-red-600" />
          <AlertDescription className="min-w-0 space-y-2">
            <p className="font-medium leading-snug wrap-break-word text-red-900">
              {error}
            </p>
            {isTimeoutError ? (
              <p className="text-xs text-red-700">
                This usually happens when a file is hard to parse. Try
                re-exporting the document (PDF/DOCX), then upload again.
              </p>
            ) : (
              <p className="text-xs text-red-700">
                Please check your files and try again. If the problem persists,
                contact support.
              </p>
            )}
          </AlertDescription>
        </Alert>
      )}

      {/* Info Alert */}
      {!isProcessing && uploadStepInfo.step !== "success" && (
        <Alert className="min-w-0 border-accent/40 bg-accent/10">
          <FileText className="h-4 w-4 shrink-0 text-accent" />
          <AlertDescription className="min-w-0 text-sm leading-snug wrap-break-word">
            Supported formats: PDF, DOCX • Max size: 35MB per file
          </AlertDescription>
        </Alert>
      )}
    </>
  );
}
