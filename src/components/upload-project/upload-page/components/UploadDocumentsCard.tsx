import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CheckCircle2, FileText } from "lucide-react";
import { FileUploadField } from "@/components/upload-project/file-upload-field/FileUploadField";
import { UploadStatusAlerts } from "@/components/upload-project/upload-status";
import type { UploadStepInfo } from "@/components/upload-project/upload-status";
import { UploadSubmitButton } from "@/components/upload-project/upload-submit-button";

interface UploadDocumentsCardProps {
  files: {
    proposal?: File;
    tna?: File;
  };
  uploadStepInfo: UploadStepInfo;
  isProcessing: boolean;
  hasFileErrors: boolean;
  error: string;
  isTimeoutError?: boolean;
  onFileUpload: (fileKey: "proposal" | "tna", file: File) => void;
  onFileError: (
    fileKey: "proposal" | "tna",
    hasError: boolean,
    message: string
  ) => void;
}

export function UploadDocumentsCard({
  files,
  uploadStepInfo,
  isProcessing,
  hasFileErrors,
  error,
  isTimeoutError = false,
  onFileUpload,
  onFileError,
}: UploadDocumentsCardProps) {
  const isEvaluating = uploadStepInfo.step === "evaluating";
  const shouldShowUploadFields =
    !isProcessing && uploadStepInfo.step !== "success";
  const shouldShowUploadedSummary =
    uploadStepInfo.step === "uploading" ||
    isEvaluating ||
    uploadStepInfo.step === "success";

  return (
    <Card className="min-w-0 border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm">
      <CardHeader className="min-w-0">
        <CardTitle className="flex flex-wrap items-center gap-2 text-balance text-primary">
          <FileText className="h-5 w-5 shrink-0" />
          Required Documents
        </CardTitle>
        <CardDescription className="min-w-0 text-pretty wrap-break-word">
          Upload both files to start AI evaluation and recommendations
        </CardDescription>
      </CardHeader>

      <CardContent className="min-w-0 space-y-6">
        {shouldShowUploadFields && (
          <>
            <FileUploadField
              id="proposal-upload"
              label="Upload Project Proposal (PDF/DOCX)"
              file={files.proposal}
              onFileChange={(file) => onFileUpload("proposal", file)}
              onError={(hasError, message) =>
                onFileError("proposal", hasError, message)
              }
              disabled={isProcessing}
            />

            <FileUploadField
              id="tna-upload"
              label="Upload TNA Report (PDF/DOCX)"
              file={files.tna}
              onFileChange={(file) => onFileUpload("tna", file)}
              onError={(hasError, message) =>
                onFileError("tna", hasError, message)
              }
              disabled={isProcessing}
            />
          </>
        )}

        {shouldShowUploadedSummary && (
          <div className="min-w-0 space-y-2 rounded-lg border border-blue-200 bg-blue-50/60 p-3">
            <p className="text-xs font-semibold tracking-wide text-blue-900 uppercase">
              Uploaded Files
            </p>

            {files.proposal && (
              <div className="flex min-w-0 items-start gap-2 text-sm text-blue-900">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                <span className="min-w-0 flex-1 leading-snug wrap-break-word">
                  {files.proposal.name}
                </span>
              </div>
            )}

            {files.tna && (
              <div className="flex min-w-0 items-start gap-2 text-sm text-blue-900">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                <span className="min-w-0 flex-1 leading-snug wrap-break-word">
                  {files.tna.name}
                </span>
              </div>
            )}
          </div>
        )}

        <UploadStatusAlerts
          uploadStepInfo={uploadStepInfo}
          error={error}
          isTimeoutError={isTimeoutError}
          isProcessing={isProcessing}
          fileNames={{
            proposal: files.proposal?.name,
            tna: files.tna?.name,
          }}
        />

        {!isProcessing && uploadStepInfo.step !== "success" && (
          <UploadSubmitButton
            isProcessing={isProcessing}
            uploadStep={uploadStepInfo.step}
            hasFileErrors={hasFileErrors}
          />
        )}
      </CardContent>
    </Card>
  );
}
