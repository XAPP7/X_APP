"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createIntroScene, type IntroScene } from "@/lib/hq/intro-scene";
import {
  getIntroState,
  getServerIntroState,
  markIntroReady,
  setIntroState,
  subscribeIntro,
} from "@/lib/hq/intro-state";
import { GlitchText } from "./glitch-text";

/** What is on screen, in order. Each stage keeps everything before it. */
const STAGE = { loading: 0, particles: 1, rain: 2, title: 3, names: 4, subtitle: 5, enter: 6 } as const;

/** Milliseconds after loading completes. */
const TIMELINE: [stage: number, at: number][] = [
  [STAGE.particles, 0],
  [STAGE.rain, 700],
  [STAGE.title, 1600],
  [STAGE.names, 2500],
  [STAGE.subtitle, 2950],
  [STAGE.enter, 3400],
];

const MIN_LOADING_MS = 700;
const MAX_LOADING_MS = 3000;
const WARP_MS = 750;
const SHUTTER_S = 0.8;
const EASE = [0.76, 0, 0.24, 1] as const;

export function Intro() {
  const state = useSyncExternalStore(subscribeIntro, getIntroState, getServerIntroState);
  // The wrapper is always in the HTML: CSS shows it as a black screen before React has loaded.
  return <div className="intro">{state !== "off" && <IntroSequence />}</div>;
}

function IntroSequence() {
  const reduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<IntroScene>(null);
  const enterRef = useRef<HTMLButtonElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const leavingRef = useRef(false);
  const [stage, setStage] = useState<number>(STAGE.loading);
  const [leaving, setLeaving] = useState<"warp" | "open" | null>(null);

  // The page behind must not be reachable while it is covered.
  useEffect(() => {
    markIntroReady();
    const page = document.getElementById("site");
    page?.setAttribute("inert", "");
    return () => page?.removeAttribute("inert");
  }, []);

  // Loading: the bar follows the real readiness of the page (fonts and resources).
  useEffect(() => {
    const started = performance.now();
    let ready = false;
    let progress = 0;
    let frame = 0;
    const timers: number[] = [];

    const loaded = new Promise<void>((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", () => resolve(), { once: true });
    });
    Promise.all([document.fonts.ready, loaded]).then(() => {
      ready = true;
    });

    const tick = (now: number) => {
      const elapsed = now - started;
      const done = (ready && elapsed > MIN_LOADING_MS) || elapsed > MAX_LOADING_MS;
      progress += ((done ? 1 : 0.7) - progress) * (done ? 0.25 : 0.06);
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
      if (progress < 0.995) {
        frame = requestAnimationFrame(tick);
        return;
      }
      if (reduced) {
        setStage(STAGE.enter);
        return;
      }
      for (const [next, at] of TIMELINE) {
        timers.push(window.setTimeout(() => setStage((current) => Math.max(current, next)), at));
      }
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
    };
  }, [reduced]);

  const showParticles = stage >= STAGE.particles && !reduced;
  useEffect(() => {
    if (!showParticles || !canvasRef.current) return;
    const scene = createIntroScene(canvasRef.current);
    sceneRef.current = scene;
    return () => {
      scene.destroy();
      sceneRef.current = null;
    };
  }, [showParticles]);

  useEffect(() => {
    if (stage === STAGE.rain) sceneRef.current?.rain();
  }, [stage]);

  const leave = useCallback(
    (mode: "enter" | "skip") => {
      if (leavingRef.current) return;
      leavingRef.current = true;
      window.scrollTo({ top: 0, behavior: "instant" });

      if (reduced) {
        setIntroState("exit");
        setIntroState("off");
        return;
      }
      const open = () => {
        setLeaving("open");
        setIntroState("exit");
      };
      if (mode === "skip") {
        open();
        return;
      }
      setLeaving("warp");
      sceneRef.current?.warp();
      window.setTimeout(open, WARP_MS);
    },
    [reduced],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") leave("skip");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [leave]);

  const open = leaving === "open";

  return (
    <div role="dialog" aria-modal="true" aria-label="Introduction" className="absolute inset-0">
      <m.div
        className="shutter top-0"
        animate={{ y: open ? "-100%" : "0%" }}
        transition={{ duration: SHUTTER_S, delay: 0.3, ease: EASE }}
        onAnimationComplete={() => {
          if (open) setIntroState("off");
        }}
      />
      <m.div
        className="shutter bottom-0"
        animate={{ y: open ? "100%" : "0%" }}
        transition={{ duration: SHUTTER_S, delay: 0.3, ease: EASE }}
      />

      {/* Everything on the black screen: swallowed by the shutters when they open. */}
      <m.div className="absolute inset-0" animate={{ opacity: open ? 0 : 1 }} transition={{ duration: 0.2 }}>
        <canvas ref={canvasRef} aria-hidden className="absolute inset-0 size-full" />
        <m.div
          aria-hidden
          className="intro-vignette"
          initial={{ opacity: 0 }}
          animate={{ opacity: stage >= STAGE.title && !leaving ? 1 : 0 }}
          transition={{ duration: 0.6 }}
        />

        <m.div
          className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center"
          animate={leaving ? { scale: 1.6, opacity: 0 } : { scale: 1, opacity: 1 }}
          transition={{ duration: WARP_MS / 1000, ease: [0.6, 0, 0.9, 0.4] }}
        >
          {/* Every line keeps its place from the start, so nothing shifts as the sequence unfolds. */}
          <h2
            className="display text-[clamp(2.25rem,min(11.6vw,21vh),10.5rem)] whitespace-nowrap"
            style={{ visibility: stage >= STAGE.title ? "visible" : "hidden" }}
          >
            {/* The key restarts the one-shot glitch at the moment the title appears. */}
            <span key={stage >= STAGE.title ? "shown" : "waiting"} className="block">
              <span className="block">
                <GlitchText text="ESCAPE" mode="once" />
              </span>{" "}
              <span className="block">
                <GlitchText text="THE MATRIX" mode="once" className="glow text-red" />
              </span>
            </span>
          </h2>
          <IntroLine
            shown={stage >= STAGE.names}
            className="mt-[clamp(1.75rem,4.5vh,3rem)] text-[clamp(1.25rem,4.6vw,2.25rem)] leading-tight font-bold [font-stretch:125%]"
          >
            ADAM <span className="text-red">×</span> ARSÈNE
          </IntroLine>
          <IntroLine
            shown={stage >= STAGE.subtitle}
            className="mt-3 text-[clamp(0.8125rem,3.3vw,1.0625rem)] font-medium tracking-[0.06em] text-[#b0b0b0]"
          >
            THINK DIFFERENT. BUILD WHAT’S NEXT.
          </IntroLine>
          <IntroLine
            shown={stage >= STAGE.enter}
            className="mt-[clamp(2rem,6vh,3.75rem)]"
            // Focus only works once the button is no longer `visibility: hidden`.
            onShown={() =>
              enterRef.current?.focus({ preventScroll: true, focusVisible: false } as FocusOptions)
            }
          >
            <button ref={enterRef} type="button" className="btn btn-solid" onClick={() => leave("enter")}>
              [ Enter the system ]
            </button>
          </IntroLine>
        </m.div>
      </m.div>

      {/* Loading bar while loading, seam of light as the shutters part. */}
      <div aria-hidden className="absolute inset-x-0 top-1/2 h-px">
        <m.div
          className="absolute inset-y-0 left-1/2 w-40 -translate-x-1/2 bg-line"
          animate={{ opacity: stage === STAGE.loading ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <div ref={barRef} className="bg-red h-px origin-left" style={{ transform: "scaleX(0)" }} />
        </m.div>
        <m.div
          className="bg-red absolute inset-0 shadow-[0_0_24px_4px_rgb(255_30_53/0.7)]"
          initial={{ scaleX: 0, opacity: 1 }}
          animate={open ? { scaleX: [0, 1, 1], opacity: [1, 1, 0] } : { scaleX: 0 }}
          transition={{ duration: 0.75, times: [0, 0.45, 1], ease: "easeOut" }}
        />
      </div>

      {!leaving && (
        <button
          type="button"
          onClick={() => leave("skip")}
          className="text-ash absolute right-[max(1.25rem,4vw)] bottom-[max(1.25rem,env(safe-area-inset-bottom))] min-h-11 px-2 text-sm transition-colors hover:text-white"
        >
          Skip intro
        </button>
      )}
    </div>
  );
}

function IntroLine({
  shown,
  className,
  onShown,
  children,
}: {
  shown: boolean;
  onShown?: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <m.div
      className={className}
      initial={false}
      onAnimationComplete={() => {
        if (shown) onShown?.();
      }}
      animate={
        shown ? { opacity: 1, y: 0, visibility: "visible" } : { opacity: 0, y: 18, visibility: "hidden" }
      }
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], visibility: { duration: 0 } }}
    >
      {children}
    </m.div>
  );
}
