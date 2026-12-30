"use client";

import { setIntroState } from "@/lib/hq/intro-state";

export function ReplayIntro({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => setIntroState("play")}>
      Replay intro
    </button>
  );
}
