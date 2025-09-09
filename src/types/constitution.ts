export interface Article {
  article: number;
  title: string;
  description: string;
}

export interface SearchFilters {
  query: string;
  articleNumber?: number;
}