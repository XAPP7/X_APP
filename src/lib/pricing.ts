/**
 * Billing options for the single "X_APP All Apps" subscription.
 *
 * Why yearly is the default:
 * card payments carry a fixed fee on every charge, on top of a percentage
 * (for example €0.25 + 1.5% for a standard EEA card on Stripe, at the time of writing).
 * On a ~€1 monthly payment that fixed part takes roughly a quarter to a third of what is
 * left after VAT, and it is paid twelve times a year. A yearly payment pays it once.
 * So yearly is pre-selected and shown first; monthly stays one click away.
 *
 * PLACEHOLDER AMOUNTS: from phase 3, the amounts shown come from the Stripe Price objects
 * (tax-inclusive, so EU consumers see one VAT-included price). These numbers only drive the static UI.
 */
export type PlanId = "yearly" | "monthly";

export interface Plan {
  id: PlanId;
  interval: "year" | "month";
  /** Price in minor units (cents), VAT included. */
  amount: number;
  currency: "EUR";
}

export const DEFAULT_PLAN: PlanId = "yearly";

export const PLANS: Record<PlanId, Plan> = {
  yearly: { id: "yearly", interval: "year", amount: 999, currency: "EUR" },
  monthly: { id: "monthly", interval: "month", amount: 99, currency: "EUR" },
};

/** Whole-percent saving of yearly versus twelve monthly payments. */
export function yearlySavingsPercent(plans: Record<PlanId, Plan> = PLANS): number {
  const twelveMonths = plans.monthly.amount * 12;
  return Math.round((1 - plans.yearly.amount / twelveMonths) * 100);
}

/** Converts minor units to a decimal amount for Intl formatting. */
export function toMajor(amount: number): number {
  return amount / 100;
}
