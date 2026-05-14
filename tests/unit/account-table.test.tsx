import { fireEvent, render, screen } from "@testing-library/react";
import { AccountTable } from "@/components/dashboard/account-table";
import { useDashboardStore } from "@/lib/store/dashboard-store";

describe("AccountTable", () => {
  beforeEach(() => {
    useDashboardStore.getState().resetFilters();
  });

  it("renders accounts and filters by status", () => {
    render(<AccountTable />);

    expect(screen.getByText("Nova Labs")).toBeInTheDocument();
    expect(screen.getByText("6 accounts match the current filters.")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/filter by status/i), { target: { value: "trial" } });

    expect(screen.getByText("Orbit Finance")).toBeInTheDocument();
    expect(screen.queryByText("Nova Labs")).not.toBeInTheDocument();
    expect(screen.getByText("1 accounts match the current filters.")).toBeInTheDocument();
  });
});
