export const TOUR_USER_LIST_DROPDOWN = "tour-user-list-dropdown";

export type TourUserListDropdownMode = "closed" | "filter" | "sort";

export type TourUserListDropdownDetail = {
  mode: TourUserListDropdownMode;
};

export const TOUR_ADD_USER_WIZARD_STEP = "tour-add-user-wizard-step";

export type TourAddUserWizardDetail = {
  step: 1 | 2 | 3;
};

export const TOUR_USER_ACTIONS_MENU = "tour-user-actions-menu";

export type TourUserActionsMenuDetail = {
  open: boolean;
};
