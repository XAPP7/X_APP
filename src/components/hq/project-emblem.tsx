import clsx from "clsx";
import type { ComponentType, CSSProperties } from "react";
import type { ProjectSlug } from "@/lib/hq/projects";

/*
 * One emblem per project, each built from what the project is. Shared rules: 400×260 artboard,
 * the site palette only, straight geometry, transform/opacity/dash animation (see hq.css, `.a-*`).
 * Coordinates are rounded so server and browser render identical markup.
 */

const RED = "#ff1e35";
const BLOOD = "#8b0015";
const INK = "#2a2424";

const step = (index: number, seconds: number) =>
  ({ "--i": `${(index * seconds).toFixed(2)}s` }) as CSSProperties;
const round = (value: number) => Math.round(value * 10) / 10;

/** X_APP: a wall of app tiles; the lit ones spell the X. */
function XApp() {
  return Array.from({ length: 9 * 15 }, (_, index) => {
    const row = Math.floor(index / 15);
    const column = index % 15;
    const offset = Math.abs(column - 7);
    const lit = offset === Math.abs(row - 4) || offset === Math.abs(row - 4) + 1;
    return (
      <rect
        key={index}
        className={lit ? "a-tile" : undefined}
        style={lit ? step(Math.abs(row - 4), 0.12) : undefined}
        x={15 + column * 25}
        y={20 + row * 25}
        width={20}
        height={20}
        fill={lit ? (row === 4 ? "#fff" : RED) : "none"}
        stroke={lit ? "none" : INK}
      />
    );
  });
}

/** FUTUR: time compressing towards a bright point that is not here yet. */
function Futur() {
  const bars = Array.from({ length: 22 }, (_, index) => {
    const x = round(330 - 330 * 0.84 ** index);
    return { x, width: round(Math.max(1, 26 * 0.86 ** index)) };
  });
  return (
    <>
      {bars.map((bar, index) => (
        <rect
          key={index}
          className="a-shift"
          style={step(index, 0.05)}
          x={bar.x}
          y={0}
          width={bar.width}
          height={260}
          fill={index > 13 ? RED : BLOOD}
          opacity={round(0.18 + index * 0.035)}
        />
      ))}
      <rect x={334} y={0} width={5} height={260} fill="#fff" />
      <rect x={339} y={0} width={61} height={260} fill={RED} />
    </>
  );
}

/** SAAS POUR DÉBUTANT: a staircase, and someone on the first step. */
function Steps() {
  return (
    <>
      {Array.from({ length: 5 }, (_, index) => (
        <g key={index}>
          <rect
            x={60 + index * 56}
            y={200 - index * 30}
            width={index === 4 ? 116 : 56}
            height={60 + index * 30}
            fill={index === 4 ? RED : BLOOD}
            opacity={index === 4 ? 1 : 0.3 + index * 0.17}
          />
          <rect
            x={60 + index * 56}
            y={200 - index * 30}
            width={index === 4 ? 116 : 56}
            height={3}
            fill={index === 4 ? "#fff" : RED}
          />
        </g>
      ))}
      <rect x={0} y={230} width={60} height={30} fill={INK} />
      <rect className="a-climb" x={76} y={174} width={26} height={26} fill="#fff" />
    </>
  );
}

/** 3D CIVILISATION: an isometric city whose districts rise as work gets done. */
function City() {
  const heights = [
    [54, 96, 38, 20],
    [30, 66, 124, 44],
    [18, 40, 58, 84],
    [10, 22, 34, 26],
  ];
  const w = 36;
  const h = 19;
  return heights.flatMap((line, row) =>
    line.map((rise, column) => {
      const x = 200 + (column - row) * w;
      const y = 130 + (column + row) * h + 6;
      const tallest = rise === 124;
      return (
        <g
          key={`${row}-${column}`}
          className="a-build"
          style={step((row * 3 + column * 5) % 7, 0.22)}
          strokeLinejoin="round"
        >
          <path d={`M${x - w} ${y - rise}L${x} ${y + h - rise}V${y + h}L${x - w} ${y}Z`} fill="#3a0009" />
          <path d={`M${x + w} ${y - rise}L${x} ${y + h - rise}V${y + h}L${x + w} ${y}Z`} fill="#1c0508" />
          <path
            d={`M${x} ${y - h - rise}L${x + w} ${y - rise}L${x} ${y + h - rise}L${x - w} ${y - rise}Z`}
            fill={tallest ? "#fff" : rise > 50 ? RED : BLOOD}
          />
        </g>
      );
    }),
  );
}

/** X_AI AGENT: one core, circuits reaching out to act on things. */
function Agent() {
  const circuits = [
    "M200 130H120L80 90V40",
    "M200 130H130L90 170H30",
    "M200 130V80L160 40V10",
    "M200 130V190L170 220V250",
    "M200 130H280L320 170V220",
    "M200 130H270L310 90H370",
    "M200 130V70L240 30H300",
    "M200 130V180L250 230H290",
  ];
  const ends = [
    [80, 40],
    [30, 170],
    [160, 10],
    [170, 250],
    [320, 220],
    [370, 90],
    [300, 30],
    [290, 230],
  ];
  return (
    <>
      <g fill="none" strokeWidth={2}>
        {circuits.map((d, index) => (
          <g key={d}>
            <path d={d} stroke={BLOOD} />
            <path
              className="a-pulse"
              style={step(index % 4, -0.5)}
              d={d}
              stroke={RED}
              strokeWidth={3}
              strokeDasharray="18 102"
            />
          </g>
        ))}
      </g>
      {ends.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x - 5} y={y - 5} width={10} height={10} fill={RED} />
      ))}
      <rect x={162} y={92} width={76} height={76} fill={RED} />
      <path d="M182 112L218 148M218 112L182 148" stroke="#fff" strokeWidth={9} />
    </>
  );
}

/** BREATHE: rings that open and close at the pace of a slow breath. */
function Breathe() {
  return [168, 134, 102, 72, 44].map((radius, index) => (
    <circle
      key={radius}
      className="a-breathe"
      style={step(4 - index, 0.18)}
      cx={200}
      cy={130}
      r={radius}
      fill={index === 4 ? RED : "none"}
      stroke={index < 2 ? BLOOD : RED}
      strokeWidth={index === 4 ? 0 : 1.5 + index * 1.5}
      opacity={round(0.4 + index * 0.15)}
    />
  ));
}

/** MÉDIATION: two sides, and the ground they share. */
function Mediation() {
  return (
    <>
      <circle className="a-meet-l" cx={150} cy={130} r={94} fill={BLOOD} opacity={0.75} />
      <circle className="a-meet-r" cx={250} cy={130} r={94} fill="none" stroke={RED} strokeWidth={2} />
      <path d="M200 50.4A94 94 0 0 1 200 209.6A94 94 0 0 1 200 50.4Z" fill={RED} />
      <rect x={199} y={0} width={2} height={260} fill="#fff" />
    </>
  );
}

const EMBLEMS: Record<ProjectSlug, ComponentType> = {
  "x-app": XApp,
  futur: Futur,
  "saas-pour-debutant": Steps,
  "3d-civilisation-productivity": City,
  "x-ai-agent": Agent,
  breathe: Breathe,
  mediation: Mediation,
};

export function ProjectEmblem({
  slug,
  live = false,
  className,
}: {
  slug: ProjectSlug;
  /** Animate continuously instead of waiting for the surrounding card to be hovered. */
  live?: boolean;
  className?: string;
}) {
  const Art = EMBLEMS[slug];
  return (
    <svg
      viewBox="0 0 400 260"
      // On the wide project page the whole emblem is shown; FUTUR is a texture and always fills.
      preserveAspectRatio={live && slug !== "futur" ? "xMidYMid meet" : "xMidYMid slice"}
      aria-hidden
      className={clsx("art", live && "live-art", className)}
    >
      <Art />
    </svg>
  );
}
