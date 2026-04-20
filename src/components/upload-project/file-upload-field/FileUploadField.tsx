import React from "react";
import { Label } from "@/components/ui/label";
import { Upload, CheckCircle, AlertCircle } from "lucide-react";

const MAX_FILE_SIZE_MB = 35;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

interface FileUploadFieldProps {
  id: string;
  label: string;
  file?: File;
  onFileChange: (file: File) => void;
  onError?: (hasError: boolean, message: string) => void;
  disabled?: boolean;
}

export function FileUploadField({
  id,
  label,
  file,
  onFileChange,
  onError,
  disabled = false,
}: FileUploadFieldProps) {
  const [error, setError] = React.useState<string | null>(null);
  const [displayFile, setDisplayFile] = React.useState<File | undefined>(
    undefined
  );

  const shownFile = displayFile ?? file;

  return (
    <div className="min-w-0 space-y-3">
      <Label className="text-base leading-snug">{label}</Label>
      <label
        htmlFor={id}
        className={`block min-w-0 touch-manipulation rounded-lg border-2 border-dashed p-4 transition-all duration-200 sm:p-6 ${
          error
            ? "border-red-400 bg-red-50/20"
            : "border-primary/25 bg-white hover:border-primary/60 hover:bg-primary/3"
        } ${disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
      >
        <div className="flex min-h-[44px] flex-col items-center justify-center gap-3">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ring-1 ${
              error
                ? "bg-red-100 ring-red-300"
                : "bg-primary/10 ring-primary/20"
            }`}
          >
            <Upload
              className={`h-6 w-6 ${error ? "text-red-500" : "text-primary"}`}
            />
          </div>
          <span
            className={`block max-w-full px-2 py-1 text-center text-sm font-medium leading-snug wrap-break-word sm:text-base ${
              error ? "text-red-600" : "text-primary"
            }`}
          >
            {shownFile ? shownFile.name : "Choose File"}
          </span>
        </div>
        {shownFile && (
          <div
            className={`mt-4 flex min-w-0 items-start gap-2 rounded-lg p-3 ${
              error ? "bg-red-50 text-red-600" : "bg-green-50 text-green-600"
            }`}
          >
            {error ? (
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
            ) : (
              <CheckCircle className="mt-0.5 h-5 w-5 shrink-0" />
            )}
            <span className="min-w-0 flex-1 text-sm font-medium leading-snug wrap-break-word">
              {shownFile.name}
            </span>
          </div>
        )}
        <input
          type="file"
          accept=".pdf,.docx"
          onChange={(e) => {
            const selected = e.target.files?.[0];
            if (selected) {
              setDisplayFile(selected);
              if (selected.size > MAX_FILE_SIZE_BYTES) {
                const msg = `File exceeds the ${MAX_FILE_SIZE_MB}MB size limit`;
                setError(msg);
                onError?.(true, msg);
                return;
              }
              setError(null);
              onError?.(false, "");
              onFileChange(selected);
            }
          }}
          className="sr-only"
          id={id}
          disabled={disabled}
        />
      </label>
    </div>
  );
}
export default FileUploadField;
