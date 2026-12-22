export interface FaqContent {
  title: string;
  accent: string;
  description: string;
  items: readonly { question: string; answer: string }[];
}
