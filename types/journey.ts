export type JourneyContent = {
  accent: string;
  title: string;
  description: string;
  stages: ReadonlyArray<{ title: string; description: string }>;
  closingEyebrow: string;
  closingTitle: readonly [string, string];
};

export type IntegrationsContent = {
  accent: string;
  title: string;
  description: string;
  platforms: readonly string[];
  closingDescription: string;
  action: { label: string; href: string };
};
