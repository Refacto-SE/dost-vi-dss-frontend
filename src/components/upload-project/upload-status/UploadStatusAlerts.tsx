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

type UploadStep = "idle" | "uploading" | "evaluating" | "success" | "error";

interface UploadStepInfo {
  step: UploadStep;
  progress: number;
  message: string;
}

interface UploadStatusAlertsProps {
  uploadStepInfo: UploadStepInfo;
  error: string;
  isProcessing: boolean;
  fileNames?: {
    proposal?: string;
    tna?: string;
  };
}

export function UploadStatusAlerts({
  uploadStepInfo,
  error,
  isProcessing,
  fileNames,
}: UploadStatusAlertsProps) {
  const getCurrentStep = () => {
    if (uploadStepInfo.step === "uploading") return { current: 1, total: 2 };
    if (uploadStepInfo.step === "evaluating") return { current: 2, total: 2 };
    return null;
  };

  const stepInfo = getCurrentStep();

  return (
    <>
      {/* Progress Indicator - Improved UX */}
      {isProcessing && (
        <div className="space-y-4 p-5 bg-linear-to-br from-blue-50 to-blue-100/50 rounded-lg border-2 border-blue-200 shadow-sm animate-in fade-in-50 duration-300">
          {/* Step Indicator */}
          {stepInfo && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {uploadStepInfo.step === "uploading" ? (
                  <Upload className="w-5 h-5 text-blue-600" />
                ) : (
                  <Brain className="w-5 h-5 text-blue-600" />
                )}
                <span className="font-semibold text-blue-900">
                  {uploadStepInfo.message}
                </span>
              </div>
              <span className="text-xs font-medium text-blue-700 bg-blue-200 px-2 py-1 rounded-full">
                Step {stepInfo.current} of {stepInfo.total}
              </span>
            </div>
          )}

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
                <ul className="text-xs text-blue-700 ml-6 space-y-0.5">
                  {fileNames.proposal && <li>• {fileNames.proposal}</li>}
                  {fileNames.tna && <li>• {fileNames.tna}</li>}
                </ul>
              </div>
            )}
            {uploadStepInfo.step === "evaluating" && (
              <div className="text-sm text-blue-800">
                <p className="font-medium flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4" />
                  AI Analysis in Progress
                </p>
                <p className="text-xs text-blue-700 leading-relaxed">
                  Our AI is evaluating project feasibility, analyzing alignment
                  with objectives, and generating actionable recommendations.
                </p>
              </div>
            )}
          </div>

          {/* Pro tip */}
          <div className="pt-3 border-t border-blue-300">
            <p className="text-xs text-blue-700 italic flex items-start gap-2">
              <span className="shrink-0 mt-0.5">💡</span>
              <span>
                {uploadStepInfo.step === "uploading"
                  ? "Your files are being securely uploaded and processed."
                  : "Don't close this window - the AI analysis is almost complete!"}
              </span>
            </p>
          </div>
        </div>
      )}

      {/* Success Message - Enhanced */}
      {uploadStepInfo.step === "success" && (
        <Alert className="border-green-500 bg-linear-to-r from-green-50 to-emerald-50 shadow-sm animate-in fade-in-50 zoom-in-95 duration-300">
          <CheckCircle2 className="w-5 h-5 text-green-600" />
          <AlertDescription className="text-green-900 font-medium">
            <div className="flex items-center justify-between">
              <span>{uploadStepInfo.message}</span>
              <Sparkles className="w-4 h-4 text-green-600 animate-pulse" />
            </div>
          </AlertDescription>
        </Alert>
      )}

      {/* Error Message - More Actionable */}
      {error && (
        <Alert className="border-red-500 bg-red-50 shadow-sm animate-in fade-in-50 duration-300">
          <AlertCircle className="w-5 h-5 text-red-600" />
          <AlertDescription className="space-y-2">
            <p className="text-red-900 font-medium">{error}</p>
            <p className="text-xs text-red-700">
              Please check your files and try again. If the problem persists,
              contact support.
            </p>
          </AlertDescription>
        </Alert>
      )}

      {/* Info Alert */}
      {!isProcessing && uploadStepInfo.step !== "success" && (
        <Alert className="border-accent/40 bg-accent/10">
          <FileText className="w-4 h-4 text-accent" />
          <AlertDescription className="text-sm">
            Supported formats: PDF, DOCX • Max size: 35MB per file
          </AlertDescription>
        </Alert>
      )}
    </>
  );
}
