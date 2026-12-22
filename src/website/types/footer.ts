export interface FooterEntry {
  label: string;
  href?: string;
}

export interface FooterData {
  homeHref: string;
  offices: readonly { name: string; address: string }[];
  groups: readonly { name: string; entries: readonly FooterEntry[] }[];
  policies: readonly FooterEntry[];
  social: readonly FooterEntry[];
  copyright: string;
}

export interface FooterSectionProps {
  content: FooterData;
}
