export interface EvaluationProgressStage {
  delayMs: number;
  progress: number;
  message: string;
}

export const ESTIMATED_EVALUATION_DURATION = "30-45 seconds";
export const LONG_WAIT_THRESHOLD_MS = 42000;
export const LONG_WAIT_PROGRESS_FLOOR = 95;
export const LONG_WAIT_MESSAGE =
  "Taking longer than expected. We are finalizing your analysis.";

export const EVALUATION_PROGRESS_STAGES: EvaluationProgressStage[] = [
  {
    delayMs: 3500,
    progress: 64,
    message: "Extracting key content from documents...",
  },
  {
    delayMs: 7000,
    progress: 69,
    message: "Classifying proposal sections and context...",
  },
  {
    delayMs: 12000,
    progress: 74,
    message: "Evaluating project feasibility...",
  },
  {
    delayMs: 16500,
    progress: 79,
    message: "Assessing alignment with SETUP objectives...",
  },
  {
    delayMs: 22000,
    progress: 84,
    message: "Reviewing budget and resource requirements...",
  },
  {
    delayMs: 27500,
    progress: 88,
    message: "Scoring implementation readiness...",
  },
  {
    delayMs: 30500,
    progress: 92,
    message: "Generating recommendations...",
  },
  {
    delayMs: 32000,
    progress: 95,
    message: "Finalizing analysis results...",
  },
];
