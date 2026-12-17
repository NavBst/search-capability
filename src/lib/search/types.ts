export interface PageSearchDoc {
  id: string;
  kind: 'page';
  route: string;
  url: string;
  title: string;
  pageTitle: string;
  description: string;
  keywords: string[];
  category: string;
  featured: boolean;
}

export interface SectionSearchDoc {
  id: string;
  kind: 'section';
  route: string;
  url: string;
  pageTitle: string;
  heading: string;
  text: string;
}

export type SearchDoc = PageSearchDoc | SectionSearchDoc;

export interface SearchIntent {
  id: string;
  phrases: string[];
  expand: string[];
  pin: string[];
}

export interface SearchIndex {
  version: number;
  generatedAt: string;
  docs: SearchDoc[];
  intents: SearchIntent[];
}

export interface SearchOverrides {
  categoryByPrefix: Record<string, string>;
  excludeRoutes: string[];
  pages: Record<
    string,
    {
      keywords?: string[];
      featured?: boolean;
      category?: string;
    }
  >;
}

export interface SnippetPart {
  text: string;
  matched: boolean;
}

export interface GroupedSectionResult {
  id: string;
  url: string;
  heading: string;
  snippet: SnippetPart[];
  score: number;
}

export interface GroupedPageResult {
  id: string;
  route: string;
  url: string;
  title: string;
  description: string;
  category: string;
  featured: boolean;
  bestMatch: boolean;
  score: number;
  sections: GroupedSectionResult[];
}

export interface SearchResponse {
  query: string;
  normalizedQuery: string;
  intentIds: string[];
  pages: GroupedPageResult[];
  featuredPages: GroupedPageResult[];
  totalMatches: number;
  latencyMs: number;
  isEmptyQuery: boolean;
}
