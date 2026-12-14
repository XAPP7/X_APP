import { useTranslations } from "next-intl";
import { Section, SectionHeader } from "@/components/ui/section";
import type { AppRecord } from "@/lib/apps/types";
import { AppCard } from "./app-card";

export function AppGrid({ apps }: { apps: AppRecord[] }) {
  const t = useTranslations("Apps");
  // On the 3-column layout, widen the first card when that makes the last row complete
  // (5 apps -> 2 + 1 / 1 + 1 + 1). Other counts keep a uniform grid.
  const featureFirst = apps.length % 3 === 2;

  return (
    <Section id="apps">
      <SectionHeader id="apps" eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />
      <ul role="list" className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {apps.map((app, index) => (
          <AppCard key={app.slug} app={app} index={index} featured={featureFirst && index === 0} />
        ))}
      </ul>
    </Section>
  );
}
