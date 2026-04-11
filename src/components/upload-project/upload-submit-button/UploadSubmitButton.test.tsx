/** @vitest-environment jsdom */
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { UploadSubmitButton } from "./UploadSubmitButton";

afterEach(() => {
  cleanup();
});

function renderSubmitButton(
  props: Partial<React.ComponentProps<typeof UploadSubmitButton>> = {}
) {
  render(
    <UploadSubmitButton
      isProcessing={false}
      uploadStep="idle"
      hasFileErrors={false}
      {...props}
    />
  );

  return screen.getByRole("button", { name: /submit for ai analysis/i });
}

describe("UploadSubmitButton", () => {
  it("shows the normal submit button text when nothing is processing", () => {
    const button = renderSubmitButton();

    expect(button).toBeEnabled();
    expect(button).toHaveTextContent("Submit for AI Analysis");
  });

  it("shows Uploading while files are being uploaded", () => {
    render(
      <UploadSubmitButton
        isProcessing={true}
        uploadStep="uploading"
        hasFileErrors={false}
      />
    );

    const button = screen.getByRole("button", { name: /uploading/i });

    expect(button).toBeDisabled();
    expect(button).toHaveTextContent("Uploading...");
  });

  it("shows Evaluating while analysis is running", () => {
    render(
      <UploadSubmitButton
        isProcessing={true}
        uploadStep="evaluating"
        hasFileErrors={false}
      />
    );

    const button = screen.getByRole("button", { name: /evaluating/i });

    expect(button).toBeDisabled();
    expect(button).toHaveTextContent("Evaluating...");
  });

  it("disables the button after success or when there are file errors", () => {
    const { rerender } = render(
      <UploadSubmitButton
        isProcessing={false}
        uploadStep="success"
        hasFileErrors={false}
      />
    );

    expect(
      screen.getByRole("button", { name: /submit for ai analysis/i })
    ).toBeDisabled();

    rerender(
      <UploadSubmitButton
        isProcessing={false}
        uploadStep="idle"
        hasFileErrors={true}
      />
    );

    expect(
      screen.getByRole("button", { name: /submit for ai analysis/i })
    ).toBeDisabled();
  });
});
