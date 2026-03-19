import { AxiosError } from "axios";
import {
  getErrorMessage as getSharedErrorMessage,
  getErrorStatusCode,
} from "@/lib/errors";

export interface ParsedUploadError {
  message: string;
  isTimeout: boolean;
}

export function parseUploadError(err: unknown): ParsedUploadError {
  const sharedMessage = getSharedErrorMessage(err);
  const statusCode = getErrorStatusCode(err);

  const axiosCode = err instanceof AxiosError ? String(err.code ?? "") : "";
  const isTimeout =
    axiosCode === "ECONNABORTED" ||
    /timeout|timed out|exceeded/i.test(sharedMessage);

  if (isTimeout) {
    return {
      isTimeout: true,
      message:
        "We could not finish analyzing this file within the expected time. Please try again, or upload a cleaner/exported PDF or DOCX version.",
    };
  }

  if (statusCode === 413) {
    return {
      isTimeout: false,
      message:
        "One of the files is too large for processing. Please reduce file size and upload again.",
    };
  }

  if (statusCode === 422) {
    return {
      isTimeout: false,
      message:
        "We could not process one of the files. Please ensure both documents are readable and in valid PDF or DOCX format.",
    };
  }

  if (statusCode !== null && statusCode >= 500) {
    return {
      isTimeout: false,
      message:
        "A technical error occurred. Please try again later or contact support.",
    };
  }

  return {
    isTimeout: false,
    message: sharedMessage,
  };
}
