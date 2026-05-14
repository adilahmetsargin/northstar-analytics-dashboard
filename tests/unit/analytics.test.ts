import { accounts, filterAccounts, formatCompactCurrency, getMetrics, getPlanSegments } from "@/lib/data/analytics";

describe("analytics data helpers", () => {
  it("calculates executive metrics", () => {
    const metrics = getMetrics(accounts);

    expect(metrics).toHaveLength(4);
    expect(metrics[0].label).toBe("Monthly recurring revenue");
    expect(metrics[0].value).toBe("$54.5K");
  });

  it("filters accounts by query, region and status", () => {
    const result = filterAccounts({ query: "nova", region: "North America", status: "active" });

    expect(result).toHaveLength(1);
    expect(result[0].company).toBe("Nova Labs");
  });

  it("groups revenue by plan", () => {
    const segments = getPlanSegments(accounts);

    expect(segments.find((segment) => segment.name === "enterprise")?.value).toBe(33500);
  });

  it("formats compact currency", () => {
    expect(formatCompactCurrency(62100)).toBe("$62.1K");
  });
});
