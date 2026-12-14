import { describe, expect, it } from "vitest";
import { DEFAULT_PLAN, PLANS, toMajor, yearlySavingsPercent } from "@/lib/pricing";

describe("pricing", () => {
  it("defaults to the yearly plan", () => {
    expect(DEFAULT_PLAN).toBe("yearly");
  });

  it("computes the yearly saving against twelve monthly payments", () => {
    expect(
      yearlySavingsPercent({
        yearly: { ...PLANS.yearly, amount: 999 },
        monthly: { ...PLANS.monthly, amount: 99 },
      }),
    ).toBe(16);
    expect(
      yearlySavingsPercent({
        yearly: { ...PLANS.yearly, amount: 1200 },
        monthly: { ...PLANS.monthly, amount: 100 },
      }),
    ).toBe(0);
  });

  it("converts minor units", () => {
    expect(toMajor(999)).toBe(9.99);
  });
});
