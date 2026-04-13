/** @vitest-environment jsdom */
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProfileTab } from "./ProfileTab";
import { UserProfile } from "@/types/auth";
import { Tabs } from "@/components/ui/tabs";

describe("ProfileTab", () => {
  const baseProfile: UserProfile = {
    id: "user-1",
    name: "user",
    email: "user@example.com",
    office: "Office A",
    position: "XYZ",
    role: "ADMIN",
    status: "ACTIVE",
  };

  function renderWithTabs(props: {
    userProfile: UserProfile;
    handleSaveProfile: (profile: UserProfile) => void;
    isPending: boolean;
  }) {
    return render(
      <Tabs defaultValue="profile">
        <ProfileTab {...props} />
      </Tabs>
    );
  }

  it("renders initial profile information", () => {
    renderWithTabs({
      userProfile: baseProfile,
      handleSaveProfile: vi.fn(),
      isPending: false,
    });

    expect(screen.getByLabelText(/Full Name/i)).toHaveValue("user");
    expect(screen.getByLabelText(/Email Address/i)).toHaveValue(
      "user@example.com"
    );
    expect(screen.getByLabelText(/Office/i)).toHaveValue("Office A");
    expect(screen.getByLabelText(/Position/i)).toHaveValue("XYZ");
    expect(screen.getByLabelText(/Email Address/i)).toBeDisabled();
  });

  it("allows editing name, office, and position, then saves", async () => {
    const user = userEvent.setup();
    const handleSaveProfile = vi.fn();

    renderWithTabs({
      userProfile: baseProfile,
      handleSaveProfile,
      isPending: false,
    });

    const editButton = document.getElementById("prof-edit-btn")!;
    await user.click(editButton);

    await user.clear(screen.getByLabelText(/Full Name/i));
    await user.type(screen.getByLabelText(/Full Name/i), "new user");

    await user.clear(screen.getByLabelText(/Office/i));
    await user.type(screen.getByLabelText(/Office/i), "Office X");

    await user.clear(screen.getByLabelText(/Position/i));
    await user.type(screen.getByLabelText(/Position/i), "ABC");

    await user.click(screen.getByRole("button", { name: /Save Profile/i }));

    expect(handleSaveProfile).toHaveBeenCalledWith({
      ...baseProfile,
      name: "New User",
      office: "Office X",
      position: "ABC",
    });
  });

  it("shows character counters when editing", async () => {
    const user = userEvent.setup();

    renderWithTabs({
      userProfile: baseProfile,
      handleSaveProfile: vi.fn(),
      isPending: false,
    });

    const nameCounter = screen.getByText(/\/50/);
    const counters30 = screen.getAllByText(/\/30/);

    expect(nameCounter).toHaveClass("opacity-0");
    counters30.forEach((counter) => expect(counter).toHaveClass("opacity-0"));

    const editButton = document.getElementById("prof-edit-btn")!;
    await user.click(editButton);

    expect(nameCounter).toHaveClass("opacity-100");
    counters30.forEach((counter) => expect(counter).toHaveClass("opacity-100"));
  });
});
