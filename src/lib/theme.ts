/**
 * Theme preference: "light" | "dark" pinned in localStorage, or absent = follow the OS.
 * localStorage (not a cookie) keeps pages statically prerendered; storing a preference the
 * user explicitly chose is strictly necessary storage and needs no consent.
 */
export type ThemePreference = "system" | "light" | "dark";
export const THEME_STORAGE_KEY = "theme";

/** Runs in <head> before first paint, so there is no flash of the wrong theme. */
export const themeInitScript = `(function(){try{var d=document.documentElement,k="${THEME_STORAGE_KEY}",m=window.matchMedia("(prefers-color-scheme: dark)");var a=function(){var s=localStorage.getItem(k);d.dataset.theme=s==="light"||s==="dark"?s:m.matches?"dark":"light"};a();m.addEventListener("change",a);window.addEventListener("storage",function(e){if(e.key===k)a()})}catch(e){}})()`;

export function readThemePreference(): ThemePreference {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    return stored === "light" || stored === "dark" ? stored : "system";
  } catch {
    return "system";
  }
}

export function applyThemePreference(preference: ThemePreference) {
  const resolved =
    preference === "system"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
      : preference;

  const commit = () => {
    try {
      if (preference === "system") localStorage.removeItem(THEME_STORAGE_KEY);
      else localStorage.setItem(THEME_STORAGE_KEY, preference);
    } catch {
      // Storage unavailable (private mode): theme still applies for this page view.
    }
    document.documentElement.dataset.theme = resolved;
  };

  // Cross-fade the theme change where supported, unless the user prefers reduced motion.
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && "startViewTransition" in document) {
    document.startViewTransition(commit);
  } else {
    commit();
  }
}
