import { CalendarXIcon, KeyRoundIcon, LayoutGridIcon } from "@/components/ui/icons";
import { useTranslations } from "next-intl";
import { revealDelay } from "@/components/ui/reveal";
import { Section, SectionHeader } from "@/components/ui/section";

const STEPS = [
  { key: "account", Icon: KeyRoundIcon },
  { key: "unlock", Icon: LayoutGridIcon },
  { key: "cancel", Icon: CalendarXIcon },
] as const;

export function HowItWorks() {
  const t = useTranslations("HowItWorks");

  return (
    <Section id="how-it-works">
      <SectionHeader id="how-it-works" eyebrow={t("eyebrow")} title={t("title")} />
      <ol role="list" className="grid gap-4 sm:gap-5 md:grid-cols-3">
        {STEPS.map(({ key, Icon }, index) => (
          <li
            key={key}
            style={revealDelay(index)}
            className="glass reveal flex flex-col gap-5 rounded-card p-7"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-accent text-accent-fg">
                <Icon className="size-5" />
              </span>
              <span aria-hidden className="font-display text-4xl text-muted/50">
                {index + 1}
              </span>
            </div>
            <h3 className="text-xl font-semibold tracking-tight">{t(`steps.${key}.title`)}</h3>
            <p className="leading-relaxed text-muted">{t(`steps.${key}.body`)}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
