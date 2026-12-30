import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { site } from "@/lib/site";
import { cn } from "@/lib/cn";

/** Brand mark: a squircle holding a 2×2 grid of apps. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn("size-8", className)}>
      <rect width="32" height="32" rx="9" fill="#2c4b35" />
      <path d="M0 9a9 9 0 0 1 9-9h14a9 9 0 0 1 9 9v2C22 6 10 6 0 14z" fill="#fff" opacity=".1" />
      <rect x="8" y="8" width="7" height="7" rx="2.4" fill="#fbf8f1" />
      <rect x="17" y="8" width="7" height="7" rx="2.4" fill="#fbf8f1" opacity=".55" />
      <rect x="8" y="17" width="7" height="7" rx="2.4" fill="#fbf8f1" opacity=".55" />
      <rect x="17" y="17" width="7" height="7" rx="2.4" fill="#e0cba0" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  const t = useTranslations("Common");
  return (
    <Link
      href="/x-app"
      aria-label={t("brandHome")}
      className={cn("press inline-flex items-center gap-2.5 rounded-full", className)}
    >
      <LogoMark />
      <span className="text-[1.0625rem] font-semibold tracking-tight">{site.name}</span>
    </Link>
  );
}
