import type { CSSProperties } from "react";

const tracks = [
  { edge: 0.407, center: 222.377 },
  { edge: 75.407, center: 225.391 },
  { edge: 140.407, center: 228.282, shift: -18 },
  { edge: 191.407, center: 230.403 },
  { edge: 234.407, center: 233.407 },
  { edge: 275.407, center: 236.411 },
  { edge: 326.407, center: 238.416 },
  { edge: 391.407, center: 241.423 },
  { edge: 466.401, center: 244.431 },
];

const railLength = 640;
const beamWidth = 64;
const rails = tracks.map(({ edge, center, shift = 0 }) => {
  const hub = 658.136 + shift;
  return {
    top: Math.min(edge, center) - 4,
    height: Math.abs(edge - center) + 8,
    left: {
      x: hub - railLength,
      path: `M${hub - railLength} ${edge} Q${hub - railLength / 2} ${center} ${hub} ${center}`,
    },
    right: {
      x: hub,
      path: `M${hub + railLength} ${edge} Q${hub + railLength / 2} ${center} ${hub} ${center}`,
    },
  };
});

const beamPhases = [-0.3, -1.5, -2.7, -3.9];
const trackOrder = [1, 3, 5, 7, 0, 2, 4, 6, 8];
const sides = ["left", "right"] as const;
const routes = sides.flatMap((_, pass) => trackOrder.map((track, index) => {
  const side = sides[(index + pass) % sides.length];
  const { top, height, [side]: rail } = rails[track];
  const fromLeft = side === "left";

  return {
    id: `integration-beam-mask-${track}-${side}`,
    rail,
    top,
    height,
    start: rail.x + (fromLeft ? -beamWidth : railLength),
    travel: `${(railLength + beamWidth) * (fromLeft ? 1 : -1)}px`,
    fill: fromLeft ? "url(#integration-beam-light)" : "url(#integration-beam-light-reverse)",
  };
}));

type BeamMotion = CSSProperties & {
  "--integration-beam-phase": string;
  "--integration-beam-travel": string;
};

export function IntegrationConnections() {
  return (
    <svg
      viewBox="0 0 1298.43 466.808"
      preserveAspectRatio="none"
      className="pointer-events-none absolute start-[4.31%] top-0 h-full w-[90.14%]"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="integration-connection-fade">
          <stop stopColor="var(--figma-integration-line)" stopOpacity="0" />
          <stop offset="50%" stopColor="var(--figma-integration-line)" stopOpacity=".72" />
          <stop offset="100%" stopColor="var(--figma-integration-line)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="integration-beam-light">
          <stop stopColor="var(--figma-red)" stopOpacity="0" />
          <stop offset="32%" stopColor="var(--figma-red)" stopOpacity=".23" />
          <stop offset="66%" stopColor="var(--figma-red)" stopOpacity=".72" />
          <stop offset="86%" stopColor="var(--figma-red)" />
          <stop offset="100%" stopColor="var(--figma-red)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="integration-beam-light-reverse" href="#integration-beam-light" x1="100%" x2="0%" />
        {routes.map(({ id, rail, top, height, start, travel, fill }) => (
          <mask
            key={id}
            id={id}
            maskUnits="userSpaceOnUse"
            x={rail.x - 2}
            y={top}
            width={railLength + 4}
            height={height}
            data-beam-start={start}
            data-beam-travel={travel}
            data-beam-fill={fill}
          >
            <path d={rail.path} fill="none" stroke="white" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
          </mask>
        ))}
      </defs>
      <g
        fill="none"
        stroke="url(#integration-connection-fade)"
        strokeWidth="1"
        className="[stroke-dasharray:3px] md:[stroke-dasharray:4px]"
      >
        {rails.map(({ left, right }) => (
          <path key={left.path} d={`${left.path} ${right.path}`} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
      <g className="motion-reduce:hidden">
        {beamPhases.map((phase, index) => {
          const route = routes[index];
          const sequence = routes.filter((_, routeIndex) => routeIndex % beamPhases.length === index);
          const motion: BeamMotion = {
            "--integration-beam-phase": `${phase}s`,
            "--integration-beam-travel": route.travel,
          };

          return (
            <g key={route.id} mask={`url(#${route.id})`}>
              <rect
                x={route.start}
                y={route.top}
                width={beamWidth}
                height={route.height}
                fill={route.fill}
                className="motion-safe:animate-integration-beam group-data-[flow-visible]/integrations:[animation-play-state:running] group-has-checked/integrations:[animation-play-state:paused]!"
                data-beam-routes={sequence.map(({ id }) => id).join(" ")}
                style={motion}
              />
            </g>
          );
        })}
      </g>
    </svg>
  );
}
