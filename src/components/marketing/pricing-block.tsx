import Form from "next/form";
import { useFormatter, useLocale, useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { CheckIcon } from "@/components/ui/icons";
import { buttonClasses } from "@/components/ui/button";
import { Section, SectionHeader } from "@/components/ui/section";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { getPathname } from "@/i18n/navigation";
import { DEFAULT_PLAN, PLANS, toMajor, yearlySavingsPercent, type Plan } from "@/lib/pricing";

const FEATURES = ["allApps", "oneAccount", "cancel", "updates"] as const;

/**
 * Home-page pricing. The yearly/monthly switch is pure CSS (radio + :has()), and the form
 * submits the chosen plan to /pricing, where phase 3 shows the full pre-contract information
 * and starts Stripe Checkout. Yearly is pre-selected (see lib/pricing.ts for why).
 */
export function PricingBlock() {
  const t = useTranslations("Pricing");
  const format = useFormatter();
  const locale = useLocale();

  const price = (plan: Plan, amount = plan.amount) =>
    format.number(toMajor(amount), { style: "currency", currency: plan.currency });

  const yearly = PLANS.yearly;
  const monthly = PLANS.monthly;
  const yearlyPerMonth = price(yearly, Math.floor(yearly.amount / 12));

  return (
    <Section id="pricing">
      <SectionHeader id="pricing" eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />

      <div data-plan-scope className="glass glass-strong reveal mx-auto max-w-xl rounded-glass p-6 sm:p-10">
        <Form action={getPathname({ href: "/pricing", locale })} className="flex flex-col gap-8">
          <SegmentedControl
            name="plan"
            legend={t("billingPeriod")}
            defaultValue={DEFAULT_PLAN}
            options={[
              { value: "yearly", label: t("yearly"), hint: t("save", { percent: yearlySavingsPercent() }) },
              { value: "monthly", label: t("monthly") },
            ]}
          />

          <div className="text-center" aria-live="polite">
            <div data-plan-show="yearly">
              <p className="flex items-baseline justify-center gap-2">
                <span className="font-display text-6xl tracking-tight sm:text-7xl">{price(yearly)}</span>
                <span className="text-lg text-muted">{t("perYear")}</span>
              </p>
              <p className="mt-2 text-sm text-muted">{t("yearlyEquivalent", { amount: yearlyPerMonth })}</p>
            </div>
            <div data-plan-show="monthly">
              <p className="flex items-baseline justify-center gap-2">
                <span className="font-display text-6xl tracking-tight sm:text-7xl">{price(monthly)}</span>
                <span className="text-lg text-muted">{t("perMonth")}</span>
              </p>
              <p className="mt-2 text-sm text-muted">{t("monthlyNote")}</p>
            </div>
            <Badge className="mt-4">{t("vatIncluded")}</Badge>
          </div>

          <ul role="list" className="grid gap-3 sm:grid-cols-2">
            {FEATURES.map((key) => (
              <li key={key} className="flex items-start gap-2.5 text-[0.9375rem]">
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-accent-fg">
                  <CheckIcon className="size-3" strokeWidth={3} />
                </span>
                {t(`features.${key}`)}
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-4">
            <button type="submit" className={buttonClasses({ size: "lg", className: "w-full" })}>
              {t("cta")}
            </button>
            {/* Renewal terms sit next to the button, before any payment step. */}
            <p data-plan-show="yearly" className="text-center text-xs leading-relaxed text-muted">
              {t("renewalYearly", { price: price(yearly) })} {t("withdrawal")}
            </p>
            <p data-plan-show="monthly" className="text-center text-xs leading-relaxed text-muted">
              {t("renewalMonthly", { price: price(monthly) })} {t("withdrawal")}
            </p>
          </div>
        </Form>
      </div>
    </Section>
  );
}
