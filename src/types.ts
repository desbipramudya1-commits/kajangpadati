export interface PhotoItem {
  id: string;
  url: string;
  caption?: string;
  alt: string;
}

export interface MemoryPhoto {
  id: string;
  url: string;
  caption: string;
  date?: string;
  tag?: string;
}

export interface ScrapbookData {
  kakakName: string;
  gugusName: string;
  senderName: string;
  tagline1: string; // e.g. "Our Memorise"
  tagline2: string; // e.g. "Kajang Padati"
  tagline3: string; // e.g. "Letter"
  quote: string;
  letterGreeting: string;
  letterParagraphs: string[];
  closingText: string;
  photos: [string, string, string, string];
  stampDate?: string;
  themeColor?: 'burgundy' | 'vintage-navy' | 'forest-green' | 'dusty-rose';
}

export interface TemplateOption {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  data: ScrapbookData;
}
