import type { CSSProperties } from "react";

export const colors = {
  red: "#FF0000",
  button: "#E42C00",
  // Darker steps of the brand red that keep text at WCAG AA contrast (4.5:1).
  "button-hover": "#C42500",
  "red-text": "#E00000",
  // Lightest red surface that still keeps red-text at 4.5:1.
  "red-tint": "#FFF2F2",
  ink: "#151515",
  nav: "#161616",
  black: "#000000",
  white: "#FFFFFF",
  page: "#F7F7F7",
  blush: "#FFEFEF",
  navy: "#00234B",
  "warm-border": "#FF4012",
  "stat-surface": "#FF000003",
  "stat-border": "#C8C8C899",
  "stat-art-border": "#C8C8C866",
  muted: "#696969",
  "ink-20": "#00000033",
  "red-10": "#FF00001A",
  "red-20": "#FF000033",
  "gray-border": "#4D4D4D1A",
  "white-90": "#FFFFFFE6",
  "footer-text": "#E6E6E6",
  "shadow-05": "#0000000D",
  "shadow-10": "#0000001A",
  "journey-crimson": "#C8102E",
  "journey-gradient-start": "#FFA3A3",
  "journey-gradient-end": "#FFD8D8",
  "integration-hub": "#FFE0E1",
  "integration-line": "#810000",
  "integration-blue": "#E6EEF2",
  "integration-blue-shadow": "#002A3F",
  "integration-instagram": "#FFE4E4",
  "integration-google": "#F2E7E7",
  "integration-whatsapp": "#DEEDE5",
  "automation-label": "#10005D",
  "automation-warm-start": "#F6E3E1",
  "automation-warm-end": "#F9DAD1",
  "automation-blush-start": "#FFE2E1",
  "automation-blush-end": "#FFEEED",
} as const;

export const radius = {
  6: "6px",
  8: "8px",
  10: "10px",
  12: "12px",
  16: "16px",
  18: "18px",
  20: "20px",
  40: "40px",
  pill: "80px",
} as const;

export const weights = { light: "300", regular: "400", medium: "500" } as const;

export const layout = { gutter: "clamp(20px, 5.55vw, 80px)" } as const;

type CssVariables = CSSProperties & Record<`--${string}`, string>;

const designStyles: CssVariables = { "--figma-gutter": layout.gutter };

for (const [token, value] of Object.entries(colors)) designStyles[`--figma-${token}`] = value;
for (const [token, value] of Object.entries(radius)) designStyles[`--figma-radius-${token}`] = value;
for (const [token, value] of Object.entries(weights)) designStyles[`--figma-weight-${token}`] = value;

export { designStyles };
