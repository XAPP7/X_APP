import { useTranslations } from "next-intl";
import { PageTransition } from "@/components/layout/page-transition";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  const t = useTranslations("NotFound");

  return (
    <PageTransition>
      <main id="main" tabIndex={-1} className="outline-none">
        <Container className="flex min-h-[60vh] items-center justify-center py-24">
          <div className="glass glass-strong flex max-w-lg flex-col items-center gap-5 rounded-glass p-10 text-center">
            <p className="font-display text-7xl text-accent-ink">404</p>
            <h1 className="font-display text-4xl">{t("title")}</h1>
            <p className="text-muted">{t("body")}</p>
            <ButtonLink href="/x-app">{t("home")}</ButtonLink>
          </div>
        </Container>
      </main>
    </PageTransition>
  );
}
