/** @vitest-environment jsdom */
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { FileUploadField } from "./FileUploadField";

afterEach(() => {
  cleanup();
});

function makeFile(size: number, name = "proposal.pdf") {
  const file = new File(["test"], name, { type: "application/pdf" });
  Object.defineProperty(file, "size", { value: size });
  return file;
}

function renderField() {
  const onFileChange = vi.fn();
  const onError = vi.fn();

  const view = render(
    <FileUploadField
      id="proposal-file"
      label="Upload proposal"
      onFileChange={onFileChange}
      onError={onError}
    />
  );

  const input = view.container.querySelector("input[type='file']");

  if (!(input instanceof HTMLInputElement)) {
    throw new Error("File input not found");
  }

  return { input, onFileChange, onError };
}

describe("FileUploadField", () => {
  it("accepts a file within the allowed size", () => {
    const { input, onFileChange, onError } = renderField();
    const file = makeFile(1024);

    fireEvent.change(input, { target: { files: [file] } });

    expect(onError).toHaveBeenCalledWith(false, "");
    expect(onFileChange).toHaveBeenCalledWith(file);
    expect(screen.getAllByText(file.name)[0]).toBeInTheDocument();
  });

  it("rejects a file above the 100MB limit", () => {
    const { input, onFileChange, onError } = renderField();
    const file = makeFile(100 * 1024 * 1024 + 1, "too-large.pdf");

    fireEvent.change(input, { target: { files: [file] } });

    expect(onFileChange).not.toHaveBeenCalled();
    expect(onError).toHaveBeenCalledWith(
      true,
      "File exceeds the 100MB size limit"
    );
    expect(screen.getAllByText(file.name)[0]).toBeInTheDocument();
  });
});
