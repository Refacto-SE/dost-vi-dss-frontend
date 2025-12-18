import React from "react";
import { Label } from "../../components/ui/label";
import { Upload, CheckCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";

interface FileUploadFieldProps {
  id: string;
  label: string;
  file?: File;
  onFileChange: (file: File) => void;
}

export function FileUploadField({
  id,
  label,
  file,
  onFileChange,
}: FileUploadFieldProps) {
  const [error, setError] = React.useState<string | null>(null);

  return (
    <div className="space-y-3">
      <Label className="text-base">{label}</Label>
      <div className="border-2 border-dashed border-[#0033A0]/30 rounded-lg p-6 hover:border-[#0033A0] hover:bg-[#0033A0]/5 transition-all duration-200">
        <div className="flex flex-col items-center gap-3">
          <label
            className="w-12 h-12 bg-[#0033A0]/10 rounded-full flex items-center justify-center cursor-pointer"
            htmlFor={id}
          >
            <Upload className="w-6 h-6 text-[#0033A0]" />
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
                  onFileChange(file);
                }
              }}
              className="hidden"
              id={id}
            />
          </label>
          <span
            className="block px-4 py-2 text-[#0033A0] text-center select-none"
            style={{ pointerEvents: "none" }}
          >
            {file ? file.name : "Choose File"}
          </span>
        </div>
        {error && (
          <Alert variant="destructive" className="mt-4">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {file && (
          <div className="mt-4 flex items-center gap-2 text-green-600 bg-green-50 p-3 rounded-lg">
            <CheckCircle className="w-5 h-5" />
            <span className="text-sm font-medium flex-1">{file.name}</span>
          </div>
        )}
      </div>
    </div>
  );
}
