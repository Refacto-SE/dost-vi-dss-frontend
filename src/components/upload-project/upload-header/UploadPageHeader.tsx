import { FileUp } from "lucide-react";

export function UploadPageHeader() {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-2 mb-2">
        <FileUp className="w-8 h-8 text-primary" />
        <h1 className="text-3xl font-bold text-primary">
          Upload Project Proposal
        </h1>
      </div>
      <p className="text-muted-foreground">
        Upload your SETUP program documents for AI evaluation
      </p>
    </div>
  );
}
