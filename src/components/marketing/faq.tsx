import { useTranslations } from "next-intl";
import { PlusIcon } from "@/components/ui/icons";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/lib/site";

// LEGAL DRAFT: the "withdrawal" and "appStore" answers make consumer-law statements.
// TODO(lawyer): review wording together with the terms of sale (phase 4).
const ITEMS = ["what", "which", "account", "cancel", "withdrawal", "appStore", "vat", "data"] as const;

export function Faq() {
  const t = useTranslations("Faq");

  return (
    <Section id="faq">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal className="flex flex-col gap-4 lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">{t("eyebrow")}</p>
          <h2 id="faq-title" className="font-display text-title">
            {t("title")}
          </h2>
          <p className="text-muted">
            {t.rich("contact", {
              address: site.supportEmail,
              email: (chunks) => (
                <a
                  href={`mailto:${site.supportEmail}`}
                  className="font-medium text-accent-ink underline underline-offset-4"
                >
                  {chunks}
                </a>
              ),
            })}
          </p>
        </Reveal>

        <div className="glass glass-strong reveal rounded-glass px-2 sm:px-4">
          {ITEMS.map((key) => (
            // `name` makes the group exclusive: opening one question closes the others.
            <details key={key} name="faq" className="faq-item border-line [&:not(:last-child)]:border-b">
              <summary className="flex min-h-16 items-center justify-between gap-6 rounded-2xl px-4 py-4 text-left text-[1.0625rem] font-medium">
                {t(`items.${key}.q`)}
                <PlusIcon className="faq-icon size-5 shrink-0 text-muted" />
              </summary>
              <p className="px-4 pb-6 leading-relaxed text-muted">{t(`items.${key}.a`)}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
