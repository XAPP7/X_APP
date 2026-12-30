/**
 * Intro state lives on <html data-intro>, not in React, so that an inline script can decide before
 * first paint whether the intro covers the page (no flash of either screen) and CSS can hold the
 * hero's entrance until the intro opens.
 *
 *   (absent) intro not shown   ·   "play" covering the page   ·   "exit" opening onto the page
 */
export type IntroState = "off" | "play" | "exit";

const STORAGE_KEY = "hq-intro-seen";
const listeners = new Set<() => void>();

/**
 * Runs in <head>. Plays once per browser session, only on the home page, never over a #section link.
 * If the app bundle never boots, the page is released after 10 s instead of staying black.
 */
export const introInitScript = `(function(){var d=document.documentElement;try{if(location.pathname==="/"&&!location.hash&&!sessionStorage.getItem("${STORAGE_KEY}")){d.dataset.intro="play";setTimeout(function(){if(!d.dataset.introReady)delete d.dataset.intro},10000)}}catch(e){}})()`;

export function subscribeIntro(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getIntroState(): IntroState {
  return (document.documentElement.dataset.intro as IntroState | undefined) ?? "off";
}

export function getServerIntroState(): IntroState {
  return "off";
}

export function setIntroState(state: IntroState) {
  const { dataset } = document.documentElement;
  if (state === "off") delete dataset.intro;
  else dataset.intro = state;

  if (state === "exit") {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Storage blocked: the intro simply plays again on the next full page load.
    }
  }
  listeners.forEach((listener) => listener());
}

/** Tells the head script's safety timeout that the intro is running. */
export function markIntroReady() {
  document.documentElement.dataset.introReady = "";
}
