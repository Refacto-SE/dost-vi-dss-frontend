import { Activity, Brain, Clock, RefreshCcw, Lightbulb } from "lucide-react";

export function AdminDashboardManual() {
  return (
    <div className="space-y-8 text-slate-800">
      <div>
        <h2 className="mb-1 text-xl font-semibold text-slate-800">
          Admin Dashboard
        </h2>
        <p className="leading-relaxed text-slate-600">
          A system-wide overview and management controls interface. Accessible
          only to users with the{" "}
          <span className="font-mono text-xs bg-gray-100 border border-gray-200 rounded px-1 py-0.5">
            ADMIN
          </span>{" "}
          role. All data on this page is <strong>static and read-only</strong>{" "}
          &mdash; there are no manual actions to take here.
        </p>
      </div>

      {/* Stats Cards */}
      <div>
        <h3 className="mb-3 flex items-center gap-2 text-base font-semibold text-slate-800">
          <Activity className="h-4 w-4 text-slate-400" />
          Summary Statistics
        </h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm flex flex-col justify-between">
            <div className="flex items-start justify-between mb-4">
              <p className="text-sm font-medium text-slate-800">
                Model Accuracy
              </p>
              <div className="bg-blue-50 p-2 rounded-full">
                <Brain className="w-5 h-5 text-blue-500" />
              </div>
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">&mdash;%</p>
              <p className="text-xs text-slate-500 mt-1">
                Current prediction accuracy
              </p>
            </div>
          </div>

          <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm flex flex-col justify-between">
            <div className="flex items-start justify-between mb-4">
              <p className="text-sm font-medium text-slate-800">
                System Health
              </p>
              <div className="bg-blue-50 p-2 rounded-full">
                <Activity className="w-5 h-5 text-blue-500" />
              </div>
            </div>
            <div>
              <p className="text-2xl font-bold text-green-500 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 inline-block"></span>
                Healthy
              </p>
              <p className="text-xs text-slate-500 mt-1">Uptime: &mdash;m</p>
            </div>
          </div>

          <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm flex flex-col justify-between">
            <div className="flex items-start justify-between mb-4">
              <p className="text-sm font-medium text-slate-800">
                Pending Retraining
              </p>
              <div className="bg-amber-50 p-2 rounded-full">
                <Clock className="w-5 h-5 text-amber-500" />
              </div>
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">&mdash;</p>
              <p className="text-xs text-slate-500 mt-1">
                Eligible projects awaiting retraining
              </p>
            </div>
          </div>

          <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm flex flex-col justify-between">
            <div className="flex items-start justify-between mb-4">
              <p className="text-sm font-medium text-slate-800">
                Last Retrained
              </p>
              <div className="bg-green-50 p-2 rounded-full">
                <RefreshCcw className="w-5 h-5 text-green-500" />
              </div>
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">&mdash;</p>
              <p className="text-xs text-slate-500 mt-1">Today</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3 text-amber-800 text-sm">
        <Lightbulb className="w-4 h-4 mt-0.5 shrink-0 text-amber-600" />
        <span>
          Retraining happens <strong>automatically in the background</strong>{" "}
          and cannot be triggered manually from this page. This page serves
          solely as a status overview.
        </span>
      </div>
    </div>
  );
}
