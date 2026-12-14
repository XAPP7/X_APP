"use client";

import { useSyncExternalStore } from "react";
import {
  applyThemePreference,
  readThemePreference,
  THEME_STORAGE_KEY,
  type ThemePreference,
} from "@/lib/theme";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  const onStorage = (event: StorageEvent) => event.key === THEME_STORAGE_KEY && onChange();
  window.addEventListener("storage", onStorage);
  return () => {
    observer.disconnect();
    window.removeEventListener("storage", onStorage);
  };
}

/** Footer selector that also allows going back to "System". */
export function ThemeSelect({
  labels,
}: {
  labels: { label: string; system: string; light: string; dark: string };
}) {
  const preference = useSyncExternalStore<ThemePreference>(subscribe, readThemePreference, () => "system");

  return (
    <label className="inline-flex items-center gap-2 text-sm text-muted">
      <span>{labels.label}</span>
      <select
        value={preference}
        onChange={(event) => applyThemePreference(event.target.value as ThemePreference)}
        className="glass-inset h-9 cursor-pointer rounded-full px-3 text-sm text-fg"
      >
        <option value="system">{labels.system}</option>
        <option value="light">{labels.light}</option>
        <option value="dark">{labels.dark}</option>
      </select>
    </label>
  );
}
