import React from "react";
import { Label } from "@/components/ui/label";
import { Upload, CheckCircle } from "lucide-react";

interface FileUploadFieldProps {
  id: string;
  label: string;
  file?: File;
  onFileChange: (file: File) => void;
  disabled?: boolean;
}

export function FileUploadField({
  id,
  label,
  file,
  onFileChange,
  disabled = false,
}: FileUploadFieldProps) {
  const [error, setError] = React.useState<string | null>(null);

  return (
    <div className="space-y-3">
      <Label className="text-base">{label}</Label>
      <label
        htmlFor={id}
        className={`block border-2 border-dashed border-primary/30 rounded-lg p-6 transition-all duration-200 ${
          disabled
            ? "opacity-60 cursor-not-allowed bg-gray-50"
            : "hover:border-primary hover:bg-primary/5 cursor-pointer"
        }`}
      >
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
            <Upload className="w-6 h-6 text-primary" />
          </div>
          <span className="block px-4 py-2 text-primary text-center">
            {file ? file.name : "Choose File"}
          </span>
          <div aria-live="polite" aria-atomic="true" className="sr-only">
            {error && <span>{error}</span>}
          </div>
        </div>
        {file && (
          <div className="mt-4 flex items-center gap-2 text-green-600 bg-green-50 p-3 rounded-lg">
            <CheckCircle className="w-5 h-5" />
            <span className="text-sm font-medium flex-1">{file.name}</span>
          </div>
        )}
        <input
          type="file"
          accept=".pdf,.docx"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              const maxSizeInMB = 100; // Maximum file size
              const maxSizeInBytes = maxSizeInMB * 1024 * 1024;
              if (file.size > maxSizeInBytes) {
                setError(
                  `File size exceeds ${maxSizeInMB}MB. Please upload a smaller file.`
                );
                return;
              }
              setError(null); // Clear error if file is valid
              onFileChange(file);
            }
          }}
          className="hidden"
          id={id}
          disabled={disabled}
        />
      </label>
    </div>
  );
}
export default FileUploadField;
