import {
  Users,
  UserPlus,
  Filter,
  Search,
  MoreVertical,
  Lightbulb,
  Mail,
  KeyRound,
} from "lucide-react";

export function UserManagementManual() {
  return (
    <div className="space-y-8 text-slate-800">
      <div>
        <h2 className="mb-1 text-xl font-semibold text-slate-800">
          User Management
        </h2>
        <p className="leading-relaxed text-slate-600">
          View all registered users, create new accounts, manage user statuses,
          reset passwords for users who have forgotten theirs, and resend
          verification emails to users with expired verification. Accessible
          only to admins.
        </p>
      </div>

      {/* Summary Stats */}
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

      {/* Search & Controls */}
      <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm">
        <h3 className="font-semibold text-gray-700 text-sm flex items-center gap-2 mb-3">
          <Search className="w-4 h-4 text-gray-400" />
          Search, Filter &amp; Sort
        </h3>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span className="flex items-center gap-1 border rounded px-2 py-1">
            <Search className="w-3 h-3" /> Search by name or email&hellip;
          </span>
          <span className="flex items-center gap-1 border rounded px-2 py-1">
            <Filter className="w-3 h-3" /> Filter by role or status
          </span>
          <span className="border rounded px-2 py-1">Sort</span>
        </div>
      </div>

      {/* User Cards & Status Badges */}
      <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm bg-white">
        <div className="bg-gray-50/80 px-5 py-4 border-b">
          <h3 className="font-semibold text-gray-700 text-sm">
            User Cards &amp; Status Badges
          </h3>
        </div>
        <div className="p-5 text-sm text-gray-600 space-y-4">
          <p>
            Each card shows: user initials avatar, full name, role badge, status
            badge, email, and evaluation count.
          </p>

          <div className="space-y-3">
            <p className="font-medium text-gray-700 text-sm">Status Badges</p>
            <div className="grid gap-2 sm:grid-cols-2">
              <div className="border rounded-lg p-3 bg-white flex items-start gap-3">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-green-50 text-green-700 border border-green-200 shrink-0 mt-0.5">
                  Active
                </span>
                <p className="text-xs text-gray-500">
                  User has a working account and can log in normally.
                </p>
              </div>
              <div className="border rounded-lg p-3 bg-white flex items-start gap-3">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-red-50 text-red-700 border border-red-200 shrink-0 mt-0.5">
                  Deactivated
                </span>
                <p className="text-xs text-gray-500">
                  Manually deactivated by an admin. Cannot log in.
                </p>
              </div>
              <div className="border rounded-lg p-3 bg-white flex items-start gap-3">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-amber-50 text-amber-700 border border-amber-200 shrink-0 mt-0.5">
                  Pending
                </span>
                <p className="text-xs text-gray-500">
                  Registered and received a temporary password but has not
                  changed it yet. 3-day window still open.
                </p>
              </div>
              <div className="border rounded-lg p-3 bg-white flex items-start gap-3">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-stone-100 text-stone-700 border border-stone-200 shrink-0 mt-0.5">
                  Expired Verification
                </span>
                <p className="text-xs text-gray-500">
                  Did not change temporary password within 3 days. Cannot log
                  in. Admin must resend verification.
                </p>
              </div>
            </div>
          </div>

          {/* Ellipsis menu per status */}
          <div className="bg-gray-50 border border-gray-100 rounded-lg p-4 space-y-3 text-xs text-gray-600">
            <p className="font-semibold text-gray-700 text-sm flex items-center gap-2">
              <MoreVertical className="w-3.5 h-3.5 text-gray-400" />
              Ellipsis Menu Actions (per status)
            </p>
            <div className="space-y-2">
              <p>
                <strong className="text-green-700">Active</strong> &mdash;
                Reset Password, Deactivate, Delete
              </p>
              <p>
                <strong className="text-gray-600">Deactivated</strong> &mdash;
                Reset Password, Activate, Delete
              </p>
              <p>
                <strong className="text-amber-700">Pending</strong> &mdash;
                Delete
              </p>
              <p>
                <strong className="text-stone-700">Expired Verification</strong>{" "}
                &mdash; Resend Verification, Delete
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Reset Password */}
      <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm">
        <h3 className="font-semibold text-gray-800 text-sm mb-2 flex items-center gap-2">
          <KeyRound className="w-4 h-4 text-primary" />
          Reset Password
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed mb-2">
          Available for <strong>Active</strong> and{" "}
          <strong>Deactivated</strong> users — use this when a user reports
          they have forgotten their password. This action:
        </p>
        <ul className="list-disc list-inside space-y-1 pl-2 text-sm text-gray-500 mb-3">
          <li>Generates a new temporary password</li>
          <li>Sends it to the user&apos;s registered email address</li>
          <li>
            <strong>Immediately logs the user out</strong> of all active
            sessions (their current session is revoked)
          </li>
          <li>
            Requires the user to log in with the temporary password and change
            it within 3 days
          </li>
          <li>Does not change the user&apos;s Active or Deactivated status</li>
        </ul>
        <div className="bg-amber-50 border border-amber-100 rounded-lg px-4 py-3 text-xs text-amber-800">
          <strong>Important:</strong> If the email fails to send, the
          password is <em>not</em> changed and an error is shown. The user&apos;s
          original password remains active.
        </div>
      </div>

      {/* Resend Verification */}
      <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm">
        <h3 className="font-semibold text-gray-800 text-sm mb-2 flex items-center gap-2">
          <Mail className="w-4 h-4 text-blue-600" />
          Resend Verification
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed mb-2">
          Available only for <strong>Expired Verification</strong> users. This
          action:
        </p>
        <ul className="list-disc list-inside space-y-1 pl-2 text-sm text-gray-500">
          <li>Generates a new temporary password</li>
          <li>Sends it to the user&apos;s registered email address</li>
          <li>Resets the user status from Expired Verification to Pending</li>
          <li>Starts a fresh 3-day expiry window</li>
        </ul>
        <p className="text-xs text-gray-400 mt-2">
          If the email fails to send, the status remains Expired Verification
          and an error is shown.
        </p>
      </div>

      {/* Add New User */}
      <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <div className="bg-gray-50 px-5 py-4 border-b flex items-center gap-2">
          <UserPlus className="w-4 h-4 text-blue-600" />
          <h3 className="font-semibold text-gray-700 text-sm">Add New User</h3>
        </div>
        <div className="p-5 text-sm text-gray-600 space-y-4">
          <p>
            Click the <strong className="text-blue-700">Add New User</strong>{" "}
            button in the top-right corner.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {["Name", "Email", "Role", "Office", "Position"].map((field) => (
              <div key={field} className="space-y-1">
                <p className="text-xs text-gray-400 font-medium">{field}</p>
                <div className="border border-gray-200 rounded-md px-3 py-2 text-sm text-gray-400 bg-white">
                  Enter {field.toLowerCase()}&hellip;
                </div>
              </div>
            ))}
          </div>
          <div className="bg-gray-50 border border-gray-100 rounded-lg p-4 text-xs text-gray-600 space-y-2 mt-2">
            <p className="font-semibold text-gray-700 text-sm">
              What happens on submission:
            </p>
            <ul className="list-disc list-inside space-y-1 pl-2">
              <li>
                Account is created with <strong>Pending</strong> status
              </li>
              <li>
                A temporary password is generated automatically (no password
                field in the form)
              </li>
              <li>
                An email is sent containing the temporary password, instructions
                to change it on first login, and a notice that it expires in 3
                days
              </li>
              <li>The new user appears in the list with a Pending badge</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Activate/Deactivate/Delete */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm">
          <h3 className="font-semibold text-gray-800 text-sm mb-2">
            Activate / Deactivate
          </h3>
          <ul className="text-sm text-gray-500 space-y-1.5">
            <li>
              <strong>Deactivating</strong> immediately prevents the user from
              logging in.
            </li>
            <li>
              <strong>Activating</strong> a deactivated user restores their
              access.
            </li>
            <li>Both actions prompt for confirmation before proceeding.</li>
          </ul>
        </div>
        <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm">
          <h3 className="font-semibold text-gray-800 text-sm mb-2">Delete</h3>
          <ul className="text-sm text-gray-500 space-y-1.5">
            <li>Permanently removes the user account.</li>
            <li>
              <strong>Cannot be undone.</strong>
            </li>
            <li>Prompts for confirmation with a warning before proceeding.</li>
          </ul>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start gap-3 text-blue-800 text-sm">
        <Lightbulb className="w-4 h-4 mt-0.5 shrink-0" />
        <span>
          <strong>Deactivating</strong> a user preserves their evaluation
          history.
          <strong> Deleting</strong> a user permanently removes their account
          and cannot be recovered.
        </span>
      </div>
    </div>
  );
}
