import { MessageSquare } from "lucide-react";

export function PredictionFeedback() {
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm bg-white">
      <div className="bg-gray-50/80 px-5 py-4 border-b flex items-center gap-2">
        <MessageSquare className="w-4 h-4 text-gray-400" />
        <h3 className="font-semibold text-gray-700 text-sm">
          Evaluator Feedback
        </h3>
      </div>
      <div className="p-5 text-sm text-gray-600 space-y-4">
        <p>
          At the bottom of the page is a{" "}
          <strong>&ldquo;Give Feedback&rdquo;</strong> button that opens the
          Prediction Feedback modal.
        </p>
        <div className="bg-gray-50 border border-gray-100 rounded-lg p-4 space-y-3 text-xs text-gray-600">
          <p className="font-semibold text-gray-700 text-sm">
            Prediction Feedback Modal
          </p>
          <div className="space-y-2">
            <p>
              <strong>Step 1</strong> &mdash; &ldquo;Do you agree with this
              prediction?&rdquo;
            </p>
            <div className="pl-4 space-y-1">
              <p>
                • <strong>&ldquo;Yes, I agree&rdquo;</strong> &mdash; records
                agreement as a positive training signal. No notes field shown.
                Submit to confirm.
              </p>
              <p>
                • <strong>&ldquo;No, I don&rsquo;t agree&rdquo;</strong> &mdash;
                shows each section with its current classification and a
                dropdown to suggest an estimated classification (High, Medium,
                or Low). All sections are optional. An optional notes field is
                shown below.
              </p>
            </div>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-800 mt-2">
            Feedback is{" "}
            <strong>queued for the next automatic retraining batch</strong>. It
            does <strong>not</strong> change the current evaluation result or
            trigger immediate re-evaluation.
          </div>
        </div>
      </div>
    </div>
  );
}
