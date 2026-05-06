import {
  LogIn,
  HelpCircle,
  AlertTriangle,
  KeyRound,
  MonitorPlay,
} from "lucide-react";

export function GettingStartedManual() {
  return (
    <div className="space-y-8 text-slate-800">
      <div>
        <h2 className="mb-1 text-xl font-semibold text-slate-800">
          Getting Started
        </h2>
        <p className="leading-relaxed text-slate-600">
          Welcome to the DOST VI Decision Support System (DSS). This section
          covers the basics of logging in, setting up your password, using the
          in-app tutorials, and understanding key system behaviors.
        </p>
      </div>

      {/* Login & Password Setup */}
      <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <div className="bg-gray-50 px-5 py-4 border-b flex items-center gap-2">
          <LogIn className="w-4 h-4 text-blue-600" />
          <h3 className="font-semibold text-gray-700 text-sm">
            Login &amp; First-Time Setup
          </h3>
        </div>
        <div className="p-5 text-sm text-gray-600 space-y-4">
          <p>
            All users must log in before accessing any page. The system checks
            your credentials and account status.
          </p>

          <div className="border border-gray-200 rounded-lg p-4 bg-white space-y-2">
            <h4 className="font-medium text-gray-800 flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-gray-500" /> Mandatory Password
              Change
            </h4>
            <p className="text-gray-500">
              When you log in with a <strong>temporary password</strong> for the
              first time, you will be redirected to a mandatory password change
              screen before you can access the dashboard.
            </p>
            <ul className="list-disc list-inside space-y-1 pl-2 mt-2">
              <li>
                Enter your temporary password, new password, and confirmation.
              </li>
              <li>
                Passwords must be at least <strong>8 characters</strong> long.
              </li>
              <li>
                The new password must include <strong>uppercase</strong>,{" "}
                <strong>lowercase</strong>, <strong>a number</strong>, and{" "}
                <strong>a special character</strong>.
              </li>
              <li>
                The new password and confirmation must match before you can
                continue.
              </li>
              <li>
                After successfully changing the password, your account becomes{" "}
                <strong>ACTIVE</strong>.
              </li>
            </ul>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 flex items-start gap-3 mt-4 text-amber-800">
            <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0 text-amber-600" />
            <span>
              <strong>Temporary passwords expire after 3 days.</strong> If your
              password expires before you log in, your login will be rejected.
              You must ask an administrator to resend a verification email.
            </span>
          </div>
        </div>
      </div>

      {/* In-App Tutorial System */}
      <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <div className="bg-gray-50 px-5 py-4 border-b flex items-center gap-2">
          <MonitorPlay className="w-4 h-4 text-blue-600" />
          <h3 className="font-semibold text-gray-700 text-sm">
            In-App Tutorial System
          </h3>
        </div>
        <div className="p-5 text-sm text-gray-600 space-y-3">
          <p>
            A step-by-step guided walkthrough is available on most feature pages
            to help you understand the interface.
          </p>
          <ul className="list-disc list-inside space-y-1.5 pl-2 text-gray-500">
            <li>
              On your <strong>first visit</strong> to a page, the tutorial
              automatically triggers.
            </li>
            <li>
              It highlights one UI element at a time with an overlay and
              tooltip.
            </li>
            <li>
              You can navigate using <strong>Next</strong>,{" "}
              <strong>Previous</strong>, or <strong>Skip</strong> to close it
              early.
            </li>
            <li>On subsequent visits, the tutorial does not auto-trigger.</li>
            <li>
              You can restart standard page tutorials anytime by clicking the{" "}
              <strong>&ldquo;Show Tutorial&rdquo;</strong> button (if available
              on the page).
            </li>
          </ul>
        </div>
      </div>

      {/* Key System Behaviors */}
      <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <div className="bg-gray-50 px-5 py-4 border-b flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-blue-600" />
          <h3 className="font-semibold text-gray-700 text-sm">
            Key System Behaviors to Know
          </h3>
        </div>
        <div className="p-5 text-sm text-gray-600 space-y-5">
          <div className="space-y-1">
            <h4 className="font-medium text-gray-800">
              1. What triggers an AI Re-evaluation?
            </h4>
            <p className="text-gray-500 leading-relaxed">
              <strong>Only</strong> uploading a new set of documents via the
              Upload Proposal page triggers a new AI evaluation. Nothing else
              does.
            </p>
          </div>

          <div className="space-y-1">
            <h4 className="font-medium text-gray-800">
              2. Things that do NOT trigger re-evaluation:
            </h4>
            <ul className="list-disc list-inside space-y-1 pl-2 text-gray-500">
              <li>
                Editing project summary fields (e.g., correcting project title
                or budget).
              </li>
              <li>
                Editing recommendation titles, descriptions, or action items.
              </li>
              <li>
                Changing a project&apos;s status (Ongoing &rarr; Graduated).
              </li>
              <li>Submitting prediction feedback.</li>
              <li>
                Saving threshold settings (this restricts re-classification, not
                re-evaluation).
              </li>
            </ul>
          </div>

          <div className="space-y-1">
            <h4 className="font-medium text-gray-800">
              3. Prediction Feedback &amp; Model Retraining
            </h4>
            <p className="text-gray-500 leading-relaxed">
              Prediction feedback submitted on the AI Prediction page is logged
              and queued for the
              <strong> next automatic retraining batch</strong>. It does not
              change the current evaluation result on the spot.
            </p>
          </div>

          <div className="space-y-1">
            <h4 className="font-medium text-gray-800">
              4. ML Classifications vs Continuous Scores
            </h4>
            <p className="text-gray-500 leading-relaxed">
              Each section of a proposal is evaluated by a dedicated ML model
              that outputs a classification (
              <strong>High, Medium, or Low</strong>). These are not continuous
              numerical scores. The overall success rate percentage you see is
              derived from these section classifications by a meta-model.
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 text-sm text-blue-800">
            <strong>Shared State:</strong> The project selected in the dropdown
            on the <strong>AI Prediction</strong> page is the exact same project
            shown on the <strong>Recommendations</strong> page. Switching the
            project on either page instantly updates the other to match.
          </div>
        </div>
      </div>
    </div>
  );
}
