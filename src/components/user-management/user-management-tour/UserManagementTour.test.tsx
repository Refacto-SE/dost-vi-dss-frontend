/** @vitest-environment jsdom */
import "@testing-library/jest-dom/vitest";
import { act, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const productTourMock = vi.fn();

vi.mock("@/components/product-tour", () => ({
  ProductTour: (props: Record<string, unknown>) => {
    productTourMock(props);
    return <div data-testid="product-tour" />;
  },
}));

import {
  TOUR_ADD_USER_WIZARD_STEP,
  TOUR_USER_ACTIONS_MENU,
  TOUR_USER_LIST_DROPDOWN,
} from "@/constant/user-management/productTour.constants";
import { UserManagementTour } from "./UserManagementTour";

describe("UserManagementTour", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers();

    Object.defineProperty(document, "readyState", {
      configurable: true,
      value: "complete",
    });

    Object.defineProperty(document, "fonts", {
      configurable: true,
      value: { ready: Promise.resolve() },
    });

    vi.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => {
      callback(0);
      return 1;
    });

    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation((query) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });

    window.HTMLElement.prototype.scrollIntoView = vi.fn();
  });

  function setupDOM() {
    const target = document.createElement("button");
    target.setAttribute("data-tour", "add-user-button");
    target.getBoundingClientRect = () =>
      ({
        width: 20,
        height: 20,
      }) as DOMRect;
    document.body.appendChild(target);

    const card = document.createElement("div");
    card.setAttribute("data-tour", "user-card");
    card.textContent = "Normal User";
    const actionBtn = document.createElement("button");
    actionBtn.setAttribute("data-tour", "user-actions");
    card.appendChild(actionBtn);
    document.body.appendChild(card);

    return () => {
      target.remove();
      card.remove();
    };
  }

  it("renders the product tour after the first target is ready", async () => {
    const cleanup = setupDOM();

    render(<UserManagementTour onComplete={vi.fn()} />);

    expect(screen.queryByTestId("product-tour")).not.toBeInTheDocument();

    await act(async () => {
      await vi.runAllTimersAsync();
    });

    expect(screen.getByTestId("product-tour")).toBeInTheDocument();
    expect(productTourMock).toHaveBeenCalledWith(
      expect.objectContaining({
        storageKey: "userGuideSeen",
        steps: expect.arrayContaining([
          expect.objectContaining({ id: "add-user-button" }),
          expect.objectContaining({ id: "filter-users" }),
          expect.objectContaining({ id: "user-actions" }),
        ]),
      })
    );

    cleanup();
  });

  it("dispatches the right events when the current step changes", async () => {
    const cleanup = setupDOM();
    const dispatchSpy = vi.spyOn(window, "dispatchEvent");

    render(<UserManagementTour onComplete={vi.fn()} />);

    await act(async () => {
      await vi.runAllTimersAsync();
    });

    const props = productTourMock.mock.lastCall?.[0] as {
      onStepChange: (
        stepIndex: number,
        stepId: string,
        isComplete: boolean
      ) => void;
    };

    act(() => {
      props.onStepChange(2, "filter-users", false);
    });
    expect(dispatchSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        type: TOUR_USER_LIST_DROPDOWN,
        detail: { mode: "filter" },
      })
    );

    act(() => {
      props.onStepChange(3, "sort-users", false);
    });
    expect(dispatchSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        type: TOUR_USER_LIST_DROPDOWN,
        detail: { mode: "sort" },
      })
    );

    act(() => {
      props.onStepChange(5, "user-actions", false);
    });
    expect(dispatchSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        type: TOUR_USER_ACTIONS_MENU,
        detail: { open: true },
      })
    );

    act(() => {
      props.onStepChange(5, "user-actions", true);
    });
    expect(dispatchSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        type: TOUR_USER_LIST_DROPDOWN,
        detail: { mode: "closed" },
      })
    );
    expect(dispatchSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        type: TOUR_USER_ACTIONS_MENU,
        detail: { open: false },
      })
    );

    cleanup();
  });

  it("resets tour state and calls onComplete when the tour finishes", async () => {
    const cleanup = setupDOM();

    const onComplete = vi.fn();
    const dispatchSpy = vi.spyOn(window, "dispatchEvent");

    render(<UserManagementTour onComplete={onComplete} />);

    await act(async () => {
      await vi.runAllTimersAsync();
    });

    const props = productTourMock.mock.lastCall?.[0] as {
      onComplete: () => void;
    };

    act(() => {
      props.onComplete();
    });

    expect(dispatchSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        type: TOUR_ADD_USER_WIZARD_STEP,
        detail: { step: 1 },
      })
    );
    expect(dispatchSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        type: TOUR_USER_LIST_DROPDOWN,
        detail: { mode: "closed" },
      })
    );
    expect(dispatchSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        type: TOUR_USER_ACTIONS_MENU,
        detail: { open: false },
      })
    );
    expect(onComplete).toHaveBeenCalled();

    cleanup();
  });

  it("closes synced tour UI when the component unmounts", async () => {
    const cleanup = setupDOM();
    const dispatchSpy = vi.spyOn(window, "dispatchEvent");

    const { unmount } = render(<UserManagementTour onComplete={vi.fn()} />);

    await act(async () => {
      await vi.runAllTimersAsync();
    });

    unmount();

    expect(dispatchSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        type: TOUR_USER_LIST_DROPDOWN,
        detail: { mode: "closed" },
      })
    );
    expect(dispatchSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        type: TOUR_USER_ACTIONS_MENU,
        detail: { open: false },
      })
    );

    cleanup();
  });
});
