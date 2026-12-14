import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Badge } from "@/components/ui/badge";
import { ArrowRightIcon } from "@/components/ui/icons";
import { revealDelay } from "@/components/ui/reveal";
import type { AppRecord } from "@/lib/apps/types";
import { cn } from "@/lib/cn";
import { AppIcon } from "./app-icon";

export function AppCard({
  app,
  index,
  featured = false,
}: {
  app: AppRecord;
  index: number;
  featured?: boolean;
}) {
  const t = useTranslations("Apps");
  const tCommon = useTranslations("Common");
  const isLive = app.status === "live";

  return (
    <li className={cn(featured && "lg:col-span-2")}>
      {/* The whole card is clickable through the stretched title link; focus ring is drawn on the card. */}
      <article
        style={revealDelay(index % 3)}
        className="glass lift reveal group relative flex h-full flex-col gap-6 rounded-card p-6 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-ring sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <AppIcon app={app} size={featured ? 80 : 64} />
          <Badge tone={isLive ? "live" : "soon"} dot>
            {t(`status.${app.status}`)}
          </Badge>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className={cn("font-semibold tracking-tight", featured ? "text-2xl" : "text-xl")}>
            <Link
              href={`/apps/${app.slug}`}
              className="outline-none after:absolute after:inset-0 after:rounded-[inherit]"
            >
              {app.name}
            </Link>
          </h3>
          {app.tagline && <p className="text-muted">{app.tagline}</p>}
          {featured && app.description && (
            <p className="mt-1 max-w-xl text-[0.9375rem] leading-relaxed text-muted">{app.description}</p>
          )}
        </div>

        <span
          aria-hidden
          className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink"
        >
          {isLive && featured ? t("onAppStore") : tCommon("learnMore")}
          <ArrowRightIcon className="size-4 transition-transform duration-500 ease-[var(--ease-spring)] group-hover:translate-x-1" />
        </span>
      </article>
    </li>
  );
}
