export type JourneyContent = {
  accent: string;
  title: string;
  description: string;
  stages: ReadonlyArray<{ title: string; description: string }>;
  closingEyebrow: string;
  closingTitle: readonly [string, string];
};
