import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ArrowDownIcon, CheckIcon } from "@/components/ui/icons";
import type { AppRecord } from "@/lib/apps/types";
import { AppDock } from "./app-dock";

const delay = (step: number) => ({ "--enter-delay": step }) as CSSProperties;

export function Hero({ apps }: { apps: AppRecord[] }) {
  const t = useTranslations("Hero");

  return (
    <section aria-labelledby="hero-title" className="pt-16 pb-12 sm:pt-24 sm:pb-20">
      <Container className="flex flex-col items-center text-center">
        <p
          className="enter glass glass-subtle mb-7 rounded-full px-4 py-1.5 text-sm font-medium text-muted"
          style={delay(0)}
        >
          {t("eyebrow")}
        </p>

        <h1 id="hero-title" className="enter max-w-4xl font-display text-display" style={delay(1)}>
          <span className="block">{t("titleLine1")}</span>
          <span className="block text-accent-ink italic">{t("titleLine2")}</span>
        </h1>

        <p className="enter mt-7 max-w-2xl text-lead text-muted" style={delay(2)}>
          {t("lead")}
        </p>

        <div className="enter mt-10 flex flex-col items-center gap-3 sm:flex-row" style={delay(3)}>
          <ButtonLink href="/x-app#pricing" size="lg">
            {t("primaryCta")}
          </ButtonLink>
          <ButtonLink href="/x-app#apps" size="lg" variant="glass">
            {t("secondaryCta")}
            <ArrowDownIcon />
          </ButtonLink>
        </div>

        <p className="enter mt-6 inline-flex items-center gap-2 text-sm text-muted" style={delay(4)}>
          <CheckIcon className="size-4 text-accent-ink" />
          {t("reassurance")}
        </p>

        <div className="mt-14 sm:mt-16">
          <AppDock apps={apps} label={t("dockLabel")} />
        </div>
      </Container>
    </section>
  );
}
