export type UploadStep =
  | "idle"
  | "uploading"
  | "evaluating"
  | "success"
  | "error";

export interface UploadStepInfo {
  step: UploadStep;
  progress: number;
  message: string;
}
