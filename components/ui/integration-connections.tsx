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
      </defs>
      <g
        fill="none"
        stroke="url(#integration-connection-fade)"
        strokeWidth="1"
        className="[--integration-dash-length:6px] [stroke-dasharray:calc(var(--integration-dash-length)/2)] md:[--integration-dash-length:8px] motion-safe:animate-integration-flow group-data-[flow-visible]/integrations:[animation-play-state:running] group-data-[flow-scrolling]/integrations:[animation-play-state:paused]! group-has-checked/integrations:[animation-play-state:paused]!"
      >
        {tracks.map(({ edge, center, shift = 0 }) => {
          const hub = 658.136 + shift;
          const left = hub - 640;
          const right = hub + 640;

          return (
            <path
              key={edge}
              d={`M${left} ${edge} Q${hub - 320} ${center} ${hub} ${center} M${right} ${edge} Q${hub + 320} ${center} ${hub} ${center}`}
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </g>
    </svg>
  );
}
