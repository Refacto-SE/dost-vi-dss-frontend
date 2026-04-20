import {
  User,
  Shield,
  SlidersHorizontal,
  Lightbulb,
  Lock,
  ShieldCheck,
} from "lucide-react";

export function SettingsManual() {
  return (
    <div className="space-y-8 text-slate-800">
      <div>
        <h2 className="mb-1 text-xl font-semibold text-slate-800">Settings</h2>
        <p className="leading-relaxed text-slate-600">
          Manage system thresholds, your profile, and account security. The page
          has three tabs:
          <strong> General</strong> (admin only), <strong>Profile</strong>, and{" "}
          <strong>Security</strong> &mdash; each documented below.
        </p>
      </div>

      {/* GENERAL TAB */}
      <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm bg-white">
        <div className="bg-gray-50/80 px-5 py-4 border-b flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-blue-600" />
          <h3 className="font-semibold text-gray-700 text-sm">
            General &mdash; Success Rate Classification
          </h3>
          <span className="text-[10px] font-medium bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full ml-1">
            Admin only
          </span>
        </div>
        <div className="p-5 text-sm text-gray-600 space-y-5">
          <p>
            Only visible and accessible to admins. Evaluators do{" "}
            <strong>not</strong> see this tab.
          </p>
          <p>
            Configure the threshold values used to classify project success
            rates. These thresholds determine the labels shown across the
            Dashboard, Projects Database, and AI Prediction page.
          </p>

          <div className="space-y-5">
            {/* Likely Successful threshold */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800 flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500 inline-block" />
                    Likely Successful Threshold
                  </p>
                  <p className="text-xs text-gray-400">
                    Projects at or above this value are classified as Likely
                    Successful
                  </p>
                </div>
                <span className="text-sm font-bold text-gray-700 bg-gray-100 px-3 py-1 rounded">
                  default: 80%
                </span>
              </div>
              <div className="relative h-2 rounded-full bg-gray-200">
                <div className="absolute left-0 h-full w-3/5 rounded-full bg-blue-600" />
              </div>
              <div className="flex justify-between text-xs text-gray-400">
                <span>50%</span>
                <span>100%</span>
              </div>
            </div>

            {/* Moderate Risk threshold */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800 flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 inline-block" />
                    Moderate Risk Threshold
                  </p>
                  <p className="text-xs text-gray-400">
                    Projects at or above this but below Likely Successful are
                    Moderate Risk
                  </p>
                </div>
                <span className="text-sm font-bold text-gray-700 bg-gray-100 px-3 py-1 rounded">
                  default: 60%
                </span>
              </div>
              <div className="relative h-2 rounded-full bg-gray-200">
                <div className="absolute left-0 h-full w-3/5 rounded-full bg-blue-600" />
              </div>
              <div className="flex justify-between text-xs text-gray-400">
                <span>30%</span>
                <span>80%</span>
              </div>
            </div>
          </div>

          <p className="text-xs text-gray-500">
            <strong>At Risk</strong> is automatically calculated as below the
            Moderate Risk threshold.
          </p>

          {/* Classification Ranges preview */}
          <div className="border border-gray-200 rounded-xl p-4 bg-white space-y-2">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
              Current Classification Ranges
            </p>
            <div className="space-y-2">
              <div className="border border-green-200 bg-green-50 rounded-lg px-4 py-2 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
                <span className="font-medium text-green-800 text-sm">
                  Likely Successful &mdash; 80%&ndash;100%
                </span>
              </div>
              <div className="border border-yellow-200 bg-yellow-50 rounded-lg px-4 py-2 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <span className="font-medium text-yellow-800 text-sm">
                  Moderate Risk &mdash; 60%&ndash;79%
                </span>
              </div>
              <div className="border border-red-200 bg-red-50 rounded-lg px-4 py-2 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                <span className="font-medium text-red-800 text-sm">
                  At Risk &mdash; below 60%
                </span>
              </div>
            </div>
          </div>

          <p className="text-gray-500 text-sm">
            Click{" "}
            <strong className="text-blue-700">Save Threshold Settings</strong>{" "}
            to apply changes.
          </p>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-xs text-amber-800">
            <strong>Important:</strong> Saving new thresholds{" "}
            <strong>retroactively re-classifies ALL existing projects</strong>{" "}
            based on their existing success scores. This does{" "}
            <strong>not</strong> re-evaluate projects &mdash; only re-labels
            them.
          </div>
        </div>
      </div>

      {/* PROFILE TAB */}
      <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm bg-white">
        <div className="bg-gray-50/80 px-5 py-4 border-b flex items-center gap-2">
          <User className="w-4 h-4 text-blue-600" />
          <h3 className="font-semibold text-gray-700 text-sm">
            Profile &mdash; Profile Information
          </h3>
        </div>
        <div className="p-5 text-sm text-gray-600 space-y-4">
          <p>
            Visible to all users. Displays and allows editing of your account
            information.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              {
                label: "Full Name",
                example: "e.g. Juan Dela Cruz",
                editable: true,
              },
              {
                label: "Email Address",
                example: "e.g. yourname@dost.gov.ph",
                editable: false,
              },
              {
                label: "Office",
                example: "e.g. DOST Region VI",
                editable: true,
              },
              {
                label: "Position",
                example: "e.g. Science Research Specialist",
                editable: true,
              },
            ].map((field) => (
              <div key={field.label} className="space-y-1">
                <p className="text-xs text-gray-400 font-medium">
                  {field.label}
                </p>
                <div
                  className={`border rounded-md px-3 py-2 text-sm ${field.editable ? "bg-white border-gray-200 text-gray-800" : "bg-gray-50 border-gray-100 text-gray-400"}`}
                >
                  {field.example}
                </div>
                {!field.editable && (
                  <p className="text-xs text-gray-400">
                    Read-only &mdash; cannot be changed.
                  </p>
                )}
              </div>
            ))}
          </div>
          <p className="text-gray-500 text-sm">
            Click <strong>Save Profile</strong> to save changes to the database.
          </p>
        </div>
      </div>

      {/* SECURITY TAB */}
      <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm bg-white">
        <div className="bg-gray-50/80 px-5 py-4 border-b flex items-center gap-2">
          <Shield className="w-4 h-4 text-blue-600" />
          <h3 className="font-semibold text-gray-700 text-sm">
            Security &mdash; Password &amp; Session
          </h3>
        </div>
        <div className="p-5 text-sm text-gray-600 space-y-6">
          <p>Visible to all users.</p>

          <div className="grid gap-5 sm:grid-cols-2">
            {/* Change Password */}
            <div className="border border-gray-200 rounded-xl p-4 bg-white space-y-3">
              <h4 className="font-semibold text-gray-800 flex items-center gap-2">
                <Lock className="w-4 h-4 text-blue-700" /> Change Password
              </h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Fill in <strong>Current Password</strong>,{" "}
                <strong>New Password</strong>, and
                <strong> Confirm New Password</strong>, then click{" "}
                <strong>Change Password</strong>.
              </p>
              <div className="text-xs text-gray-500 bg-gray-50 border border-gray-100 rounded-lg p-3 space-y-1">
                <p className="font-medium text-gray-700 mb-1">
                  Password requirements:
                </p>
                <p className="flex items-center gap-1">
                  <span className="text-green-500">✓</span> Minimum 8 characters
                </p>
                <p className="flex items-center gap-1">
                  <span className="text-green-500">✓</span> Passwords must match
                </p>
              </div>
              <p className="text-xs text-gray-400">
                Shows an error if the current password is wrong or new passwords
                do not match.
              </p>
            </div>

            {/* Session Management */}
            <div className="border border-gray-200 rounded-xl p-4 bg-white space-y-3">
              <h4 className="font-semibold text-gray-800 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-blue-700" /> Session
                Management
              </h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Configure the session timeout duration &mdash; how long the
                system waits before automatically logging you out due to
                inactivity.
              </p>
              <div className="space-y-2 text-xs text-gray-600">
                <p className="font-medium">Session Timeout options:</p>
                {["30 minutes", "1 hour (default)", "2 hours", "4 hours"].map(
                  (opt) => (
                    <div key={opt} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full border border-gray-300" />
                      <span>{opt}</span>
                    </div>
                  )
                )}
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-800">
                Editable by <strong>admins only</strong>. Evaluators can view
                but not modify the timeout setting.
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start gap-3 text-blue-800 text-sm">
        <Lightbulb className="w-4 h-4 mt-0.5 shrink-0" />
        <span>
          Changes to <strong>Success Rate Classification</strong> thresholds
          affect how project badges are displayed across the entire platform
          &mdash; including the Dashboard, Projects Database, and AI Prediction
          page. All existing projects are retroactively re-classified.
        </span>
      </div>
    </div>
  );
}
