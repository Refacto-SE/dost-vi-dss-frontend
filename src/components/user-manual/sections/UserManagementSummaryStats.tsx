import { Users } from "lucide-react";

export function UserManagementSummaryStats() {
  return (
    <div>
      <h3 className="mb-3 flex items-center gap-2 text-base font-semibold text-slate-800">
        <Users className="h-4 w-4 text-slate-400" />
        Summary Statistics
      </h3>
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          {
            label: "TOTAL USERS",
            sub: "All registered users",
            color: "text-blue-500",
            bg: "bg-blue-50",
          },
          {
            label: "ADMINISTRATORS",
            sub: "Admin role count",
            color: "text-red-500",
            bg: "bg-red-50",
          },
          {
            label: "EVALUATORS",
            sub: "Evaluator role count",
            color: "text-green-500",
            bg: "bg-green-50",
          },
          {
            label: "TOTAL EVALUATIONS",
            sub: "All-time count",
            color: "text-purple-500",
            bg: "bg-purple-50",
          },
        ].map((s) => (
          <div
            key={s.label}
            className="border border-gray-200 rounded-xl p-4 bg-white shadow-sm flex items-center gap-3"
          >
            <div
              className={`w-10 h-10 rounded-full ${s.bg} ${s.color} flex items-center justify-center shrink-0`}
            >
              <Users className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-gray-400 font-medium">{s.label}</p>
              <p className="text-xl font-bold text-gray-900">&mdash;</p>
              <p className="text-xs text-gray-400">{s.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
