import React from "react";
import { vi } from "vitest";

export const routerPushMock = vi.fn();
export const createQueryStringMock = vi.fn();
export const buildListParamsMock = vi.fn();
export const useProjectsMock = vi.fn();
export const useUpdateProjectStatusMock = vi.fn();
export const useProjectStatusCountsMock = vi.fn();
export const searchCardMock = vi.fn();
export const summaryCardsMock = vi.fn();
export const projectListMock = vi.fn();
export const tourProviderMock = vi.fn();

export const statusCounts = {
  INPROGRESS: 2,
  GRADUATED: 1,
  TERMINATED: 1,
  WITHDRAWN: 0,
};

export const listMeta = {
  page: 2,
  pageCount: 3,
  totalCount: 11,
  hasNextPage: true,
  hasPreviousPage: true,
};

export const mockState = {
  searchParamValues: {} as Record<string, string | null>,
};

vi.mock("lucide-react", () => ({
  Database: () => <span data-testid="database-icon" />,
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: routerPushMock,
  }),
  useSearchParams: () => ({
    get: (key: string) => mockState.searchParamValues[key] ?? null,
  }),
  usePathname: () => "/projects",
}));

vi.mock("@/utils/project-database/queryParamHelper", () => ({
  createQueryString: (...args: unknown[]) => createQueryStringMock(...args),
  buildListParams: (...args: unknown[]) => buildListParamsMock(...args),
}));

vi.mock("@/hooks/project-database/useProjects", () => ({
  useProjects: (...args: unknown[]) => useProjectsMock(...args),
  useUpdateProjectStatus: () => useUpdateProjectStatusMock(),
  useProjectStatusCounts: () => useProjectStatusCountsMock(),
}));

vi.mock("@/components/project-database/search-project", () => ({
  SearchCard: (props: Record<string, unknown>) => {
    searchCardMock(props);
    const onSearchChange = props.onSearchChange as (value: string) => void;
    return (
      <button onClick={() => onSearchChange("x".repeat(120))}>
        Change search
      </button>
    );
  },
}));

vi.mock("@/components/project-database/summary-cards", () => ({
  SummaryCards: (props: Record<string, unknown>) => {
    summaryCardsMock(props);
    const onStatusSelect = props.onStatusSelect as (s: string) => void;
    return (
      <div>
        <button onClick={() => onStatusSelect("GRADUATED")}>
          Select graduated
        </button>
        <button onClick={() => onStatusSelect("TERMINATED")}>
          Select terminated
        </button>
      </div>
    );
  },
}));

vi.mock("@/components/project-database/project-list/list", () => ({
  ProjectList: (props: Record<string, unknown>) => {
    projectListMock(props);
    const onSelect = props.onClassificationSelect as (
      id: string,
      title: string,
      status: string
    ) => void;
    return (
      <div>
        <button
          onClick={() => onSelect("project-1", "Solar Dryer", "GRADUATED")}
        >
          Choose graduated
        </button>
        <button
          onClick={() => onSelect("project-1", "Solar Dryer", "INPROGRESS")}
        >
          Choose in progress
        </button>
      </div>
    );
  },
}));

vi.mock("@/components/ui/alert-dialog", () => {
  const Wrap = ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  );
  return {
    AlertDialog: ({
      children,
      open,
    }: {
      children: React.ReactNode;
      open: boolean;
    }) => (open ? <div data-testid="alert-dialog">{children}</div> : null),
    AlertDialogContent: Wrap,
    AlertDialogHeader: Wrap,
    AlertDialogFooter: Wrap,
    AlertDialogDescription: Wrap,
    AlertDialogTitle: ({ children }: { children: React.ReactNode }) => (
      <div data-testid="alert-dialog-title">{children}</div>
    ),
    AlertDialogAction: ({
      children,
      onClick,
      disabled,
    }: {
      children: React.ReactNode;
      onClick?: React.MouseEventHandler;
      disabled?: boolean;
    }) => (
      <button onClick={onClick} disabled={disabled}>
        {children}
      </button>
    ),
    AlertDialogCancel: ({
      children,
      disabled,
    }: {
      children: React.ReactNode;
      disabled?: boolean;
    }) => <button disabled={disabled}>{children}</button>,
  };
});

vi.mock("@/components/ui/input", () => ({
  Input: (props: React.ComponentProps<"input">) => <input {...props} />,
}));

vi.mock("@/lib/utils", () => ({
  cn: (...args: unknown[]) => args.filter(Boolean).join(" "),
}));

vi.mock("sonner", () => ({
  toast: { error: vi.fn() },
}));

vi.mock("@/utils/project-database/projectDatabaseHelper", () => ({
  formatStatusLabel: (status: string) =>
    ({
      GRADUATED: "Graduated",
      TERMINATED: "Terminated",
      WITHDRAWN: "Withdrawn",
      INPROGRESS: "In Progress",
    })[status] ?? status,
  isValidRepaymentRateInput: (value: string) => {
    const n = Number(value);
    return value.trim() !== "" && Number.isFinite(n) && n >= 0 && n <= 100;
  },
  STATUSES_REQUIRING_REPAYMENT_RATE: ["GRADUATED", "TERMINATED", "WITHDRAWN"],
}));

vi.mock("@/components/project-database/project-database-tour", () => ({
  ProjectDatabaseTourProvider: ({
    children,
    tourEnabled,
  }: {
    children: React.ReactNode;
    tourEnabled: boolean;
  }) => {
    tourProviderMock({ tourEnabled });
    return <div data-testid="tour-provider">{children}</div>;
  },
}));
