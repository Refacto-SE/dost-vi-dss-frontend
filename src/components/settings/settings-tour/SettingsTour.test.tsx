/** @vitest-environment jsdom */
import "@testing-library/jest-dom";
import { render } from "@testing-library/react";
import { SettingsTour, SETTINGS_TOUR_STORAGE_KEY } from "./SettingsTour";
import { ProductTourProps } from "@/types/product-tour";

let lastProductTourProps: ProductTourProps | undefined;

vi.mock("@/components/product-tour", () => ({
  ProductTour: (props: ProductTourProps) => {
    lastProductTourProps = props;
    return <div data-testid="product-tour" />;
  },
}));

describe("SettingsTour", () => {
  beforeEach(() => {
    lastProductTourProps = undefined;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders ProductTour with correct steps and storage key", () => {
    const setActiveTab = vi.fn();
    render(
      <SettingsTour
        onComplete={vi.fn()}
        onStepChange={vi.fn()}
        storageKey={SETTINGS_TOUR_STORAGE_KEY}
        setActiveTab={setActiveTab}
        isAdmin={true} // 👈 ensure admin mode
      />
    );

    expect(lastProductTourProps).toBeDefined();
    expect(lastProductTourProps!.steps).toHaveLength(3);
    expect(lastProductTourProps!.storageKey).toBe(SETTINGS_TOUR_STORAGE_KEY);
  });

  it("calls setActiveTab when step changes and is not complete", () => {
    const setActiveTab = vi.fn();
    const onStepChange = vi.fn();

    render(
      <SettingsTour
        onComplete={vi.fn()}
        onStepChange={onStepChange}
        storageKey="test-key"
        setActiveTab={setActiveTab}
      />
    );

    lastProductTourProps!.onStepChange?.(1, "settings-profile-tab", false);

    expect(setActiveTab).toHaveBeenCalledWith("profile");
    expect(onStepChange).toHaveBeenCalledWith(1, "settings-profile-tab", false);
  });

  it("does not call setActiveTab when step is complete", () => {
    const setActiveTab = vi.fn();
    const onStepChange = vi.fn();

    render(
      <SettingsTour
        onComplete={vi.fn()}
        onStepChange={onStepChange}
        storageKey="test-key"
        setActiveTab={setActiveTab}
      />
    );

    lastProductTourProps!.onStepChange?.(2, "settings-security-tab", true);

    expect(setActiveTab).not.toHaveBeenCalled();
    expect(onStepChange).toHaveBeenCalledWith(2, "settings-security-tab", true);
  });
});
