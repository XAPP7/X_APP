import { cacheLife } from "next/cache";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getApps } from "@/lib/apps/queries";
import { site } from "@/lib/site";
import { LogoMark } from "./logo";
import { ThemeSelect } from "./theme-select";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const linkClass = "text-muted transition-colors hover:text-fg";

export async function SiteFooter() {
  const [t, tTheme, apps, year] = await Promise.all([
    getTranslations("Footer"),
    getTranslations("Theme"),
    getApps(),
    currentYear(),
  ]);

  return (
    <footer className="px-3 pt-16 pb-3 sm:px-5 sm:pb-5">
      <div className="glass glass-strong mx-auto max-w-6xl rounded-glass px-6 py-12 sm:px-10">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <LogoMark />
              <span className="text-lg font-semibold tracking-tight">{site.name}</span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-muted">{t("tagline")}</p>
          </div>

          <nav aria-labelledby="footer-apps">
            <h2 id="footer-apps" className="mb-4 text-sm font-semibold">
              {t("appsHeading")}
            </h2>
            <ul className="flex flex-col gap-2.5 text-sm">
              {apps.map((app) => (
                <li key={app.slug}>
                  <Link href={`/apps/${app.slug}`} className={linkClass}>
                    {app.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-product">
            <h2 id="footer-product" className="mb-4 text-sm font-semibold">
              {t("productHeading")}
            </h2>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li>
                <Link href="/x-app#pricing" className={linkClass}>
                  {t("pricing")}
                </Link>
              </li>
              <li>
                <Link href="/account" className={linkClass}>
                  {t("account")}
                </Link>
              </li>
              <li>
                <Link href="/x-app#faq" className={linkClass}>
                  {t("faq")}
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-labelledby="footer-legal">
            <h2 id="footer-legal" className="mb-4 text-sm font-semibold">
              {t("legalHeading")}
            </h2>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li>
                <Link href="/legal/terms" className={linkClass}>
                  {t("terms")}
                </Link>
              </li>
              <li>
                <Link href="/legal/privacy" className={linkClass}>
                  {t("privacy")}
                </Link>
              </li>
              <li>
                <Link href="/legal/notice" className={linkClass}>
                  {t("legalNotice")}
                </Link>
              </li>
              <li>
                <Link href="/legal/cookies" className={linkClass}>
                  {t("cookies")}
                </Link>
              </li>
              <li>
                <Link href="/legal/withdrawal" className={linkClass}>
                  {t("withdrawal")}
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* EU Directive 2023/2673: the withdrawal/cancellation function must be easy to find from every page. */}
        <div className="mt-10 flex flex-col gap-6 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/cancel"
            className="text-sm font-semibold text-fg underline decoration-line decoration-2 underline-offset-4 hover:decoration-current"
          >
            {t("cancel")}
          </Link>
          <ThemeSelect
            labels={{
              label: tTheme("label"),
              system: tTheme("system"),
              light: tTheme("light"),
              dark: tTheme("dark"),
            }}
          />
        </div>

        <p className="mt-6 text-xs text-muted">
          {t("rights", { year, company: site.company.legalName, country: site.company.country })}
        </p>
      </div>
    </footer>
  );
}
