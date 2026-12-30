import type { FounderId } from "@/lib/hq/projects";

/*
 * Instead of portraits: the × of ADAM × ARSÈNE, cut in two. Each card holds one half, woven from its
 * own thread (Adam horizontal, Arsène vertical). Side by side, or stacked on small screens, they
 * complete it.
 */

const STROKES = "M0 -70V70L600 550V410ZM0 410V550L600 70V-70Z";

const CROPS = {
  adam: {
    wide: { viewBox: "0 0 300 480", align: "xMaxYMid slice" },
    stacked: { viewBox: "0 0 600 240", align: "xMidYMax slice" },
  },
  arsene: {
    wide: { viewBox: "300 0 300 480", align: "xMinYMid slice" },
    stacked: { viewBox: "0 240 600 240", align: "xMidYMin slice" },
  },
} as const;

function Half({ founder, crop }: { founder: FounderId; crop: "wide" | "stacked" }) {
  const { viewBox, align } = CROPS[founder][crop];
  const id = `${founder}-${crop}`;
  const horizontal = founder === "adam";

  return (
    <svg viewBox={viewBox} preserveAspectRatio={align} aria-hidden className="size-full">
      <defs>
        <pattern id={`${id}-thread`} width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width={horizontal ? 8 : 4} height={horizontal ? 4 : 8} fill="#fff" />
        </pattern>
        <radialGradient id={`${id}-heat`} gradientUnits="userSpaceOnUse" cx="300" cy="240" r="380">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.12" stopColor="#ff1e35" />
          <stop offset="0.55" stopColor="#ff1e35" />
          <stop offset="1" stopColor="#8b0015" stopOpacity="0.35" />
        </radialGradient>
        <mask id={`${id}-mask`} maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="480">
          <rect
            className={horizontal ? "drift-y" : "drift-x"}
            x="-20"
            y="-20"
            width="640"
            height="520"
            fill={`url(#${id}-thread)`}
          />
        </mask>
      </defs>
      <g mask={`url(#${id}-mask)`}>
        <path d={STROKES} fill={`url(#${id}-heat)`} />
      </g>
    </svg>
  );
}

export function FounderFigure({ founder }: { founder: FounderId }) {
  return (
    <>
      <div className="hidden size-full md:block">
        <Half founder={founder} crop="wide" />
      </div>
      <div className="size-full md:hidden">
        <Half founder={founder} crop="stacked" />
      </div>
    </>
  );
}
