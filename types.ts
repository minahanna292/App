export interface DailyDeal {
  day: string;
  date: string;
  title: string;
  description: string;
  subtext?: string;
  theme: string; // Tailwind classes for specific color themes
  textColor: string;
  icon?: string;
  highlight?: boolean;
}

export type ImageSize = '1K' | '2K' | '4K';

export interface GeneratedImage {
  url: string;
  prompt: string;
  size: ImageSize;
}
