import { Database } from "lucide-react";

export function ProjectDatabaseHeader() {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-2 mb-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 ring-1 ring-blue-100">
          <Database className="h-5 w-5 text-primary" />
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-primary">
          Projects Database
        </h1>
      </div>
      <p className="text-slate-600">
        View and manage all project proposals with their evaluation status
      </p>
    </div>
  );
}
