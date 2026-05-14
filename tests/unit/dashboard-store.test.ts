import { act } from "@testing-library/react";
import { useDashboardStore } from "@/lib/store/dashboard-store";

describe("dashboard store", () => {
  beforeEach(() => {
    useDashboardStore.getState().resetFilters();
  });

  it("updates and resets filters", () => {
    act(() => useDashboardStore.getState().setQuery("nova"));
    act(() => useDashboardStore.getState().setRegion("Europe"));
    act(() => useDashboardStore.getState().setStatus("trial"));

    expect(useDashboardStore.getState().filters).toEqual({
      query: "nova",
      region: "Europe",
      status: "trial"
    });

    act(() => useDashboardStore.getState().resetFilters());

    expect(useDashboardStore.getState().filters).toEqual({
      query: "",
      region: "all",
      status: "all"
    });
  });
});
