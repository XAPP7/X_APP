import { useLocale, useTranslations } from "next-intl";
import { getPathname, Link } from "@/i18n/navigation";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";
import { NAV_ITEMS } from "./nav-items";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  const t = useTranslations("Nav");
  const tTheme = useTranslations("Theme");
  const locale = useLocale();
  const items = NAV_ITEMS.map((item) => ({ href: item.href, label: t(item.key) }));
  const localized = (href: string) => getPathname({ href, locale });

  return (
    // Named so page view transitions keep the header still while content changes.
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5" style={{ viewTransitionName: "site-header" }}>
      <div aria-hidden className="header-veil" />
      <div className="glass relative mx-auto flex h-15 max-w-6xl items-center justify-between gap-3 rounded-full py-2 pr-2 pl-4 sm:pl-5">
        <Logo />

        <nav aria-label={t("label")} className="hidden md:block">
          <ul className="flex items-center gap-1">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="press inline-flex h-9 items-center rounded-full px-3.5 text-[0.9375rem] text-muted hover:bg-fg/[0.06] hover:text-fg"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle label={tTheme("toggle")} />
          <ButtonLink href="/login" variant="ghost" size="sm" className="hidden sm:inline-flex">
            {t("signIn")}
          </ButtonLink>
          <ButtonLink href="/x-app#pricing" size="sm" className="hidden sm:inline-flex">
            {t("getStarted")}
          </ButtonLink>
          <MobileNav
            items={[...items, { href: "/login", label: t("signIn") }].map((item) => ({
              ...item,
              href: localized(item.href),
            }))}
            cta={{ href: localized("/x-app#pricing"), label: t("getStarted") }}
            labels={{ open: t("openMenu"), close: t("closeMenu"), nav: t("label") }}
          />
        </div>
      </div>
    </header>
  );
}
