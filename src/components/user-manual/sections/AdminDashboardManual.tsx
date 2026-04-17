import { LayoutDashboard, Users, Activity, Lightbulb } from "lucide-react";

export function AdminDashboardManual() {
  return (
    <div className="space-y-8 text-slate-800">
      <div>
        <h2 className="mb-1 text-xl font-semibold text-slate-800">
          Admin Dashboard
        </h2>
        <p className="leading-relaxed text-slate-600">
          A system-wide overview of user counts, model accuracy, and AI model
          performance metrics. Accessible only to users with the{" "}
          <span className="font-mono text-xs bg-gray-100 border border-gray-200 rounded px-1 py-0.5">
            ADMIN
          </span>{" "}
          role. All data on this page is <strong>read-only</strong> &mdash;
          there are no actions to take.
        </p>
      </div>

      {/* Stats Cards */}
      <div>
        <h3 className="mb-3 flex items-center gap-2 text-base font-semibold text-slate-800">
          <Activity className="h-4 w-4 text-slate-400" />
          Summary Statistics
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm">
            <div className="flex items-start justify-between mb-3">
              <p className="text-xs text-gray-400 uppercase tracking-wide">
                Total Users
              </p>
              <Users className="w-5 h-5 text-blue-400" />
            </div>
            <p className="text-2xl font-bold text-gray-900">&mdash;</p>
            <p className="text-xs text-gray-500 mt-2">
              Total registered user count, with net change this month (e.g., +2
              this month).
            </p>
          </div>
          <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm">
            <div className="flex items-start justify-between mb-3">
              <p className="text-xs text-gray-400 uppercase tracking-wide">
                Model Accuracy
              </p>
              <LayoutDashboard className="w-5 h-5 text-orange-400" />
            </div>
            <p className="text-2xl font-bold text-gray-900">&mdash;%</p>
            <p className="text-xs text-gray-500 mt-2">
              Current accuracy of the AI prediction model, with change from last
              update.
            </p>
          </div>
        </div>
      </div>

      {/* AI Model Performance */}
      <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <div className="bg-gray-50 px-5 py-4 border-b">
          <h3 className="font-semibold text-gray-700 text-sm flex items-center gap-2">
            <Activity className="w-4 h-4 text-blue-500" />
            AI Model Performance
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">
            Training metrics and accuracy trends
          </p>
        </div>
        <div className="p-5 text-sm text-gray-600 space-y-4">
          <div className="space-y-2">
            <p className="font-medium text-gray-700">Prediction Accuracy</p>
            <p className="text-xs text-gray-500">
              Shown as a percentage with a progress bar toward the 95% target.
            </p>
            <div className="relative h-3 rounded-full bg-gray-200 overflow-hidden">
              <div className="absolute left-0 h-full w-4/5 rounded-full bg-linear-to-r from-blue-500 to-blue-600" />
            </div>
            <div className="flex justify-between text-xs text-gray-400">
              <span>0%</span>
              <span>Target: 95%</span>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-4 mt-4">
            {[
              {
                label: "Training Samples",
                desc: "Total training samples used in last retraining",
              },
              {
                label: "Feedback Corrections",
                desc: "Total feedback submissions received",
              },
              {
                label: "Last Updated",
                desc: "Time since last model retraining",
              },
              {
                label: "Version",
                desc: "Current model version (v1, v2, v3, etc.)",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-gray-50 border border-gray-100 rounded-lg p-3"
              >
                <p className="text-xs text-gray-400 mb-1">{stat.label}</p>
                <p className="font-bold text-gray-800">&mdash;</p>
                <p className="text-xs text-gray-400 mt-1">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3 text-amber-800 text-sm">
        <Lightbulb className="w-4 h-4 mt-0.5 shrink-0 text-amber-600" />
        <span>
          Retraining happens <strong>automatically in the background</strong>{" "}
          and cannot be triggered manually from this page.
        </span>
      </div>
    </div>
  );
}
