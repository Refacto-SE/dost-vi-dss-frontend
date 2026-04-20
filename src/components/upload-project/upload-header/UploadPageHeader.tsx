import { FileUp } from "lucide-react";

export function UploadPageHeader() {
  return (
    <div className="mx-auto min-w-0 max-w-full px-1 text-center sm:px-0">
      <div className="mb-2 flex flex-wrap items-center justify-center gap-2">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 ring-1 ring-blue-100">
          <FileUp className="h-5 w-5 text-primary" />
        </div>
        <h1 className="min-w-0 max-w-full text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
          Upload Project Proposal
        </h1>
      </div>
      <p className="text-pretty text-slate-600">
        Upload your SETUP program documents for AI evaluation
      </p>
    </div>
  );
}
