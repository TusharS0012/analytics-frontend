export interface Sector {
  id: number;
  name: string;
  description?: string | null;
  created_at?: string;
}

export interface NewsItem {
  id: number;
  source: string | null;
  url: string | null;
  title: string | null;
  tickers?: string[] | null;
  content: string | null;
  published_at: string | null;
  sentiment_score: number | null;
  sentiment_label: string | null;
  sector_id: number | null;
  processed_at?: string | null;
}

export interface SentimentAggregateLatest {
  sector: string;
  sector_id: number;
  avg_sentiment: number;
  news_count: number;
  window_start?: string | number | Date;
  window_end?: string; // ⬅ FIXED
}

export interface SectorDto {
  id: number;
  name: string;
  description?: string | null;
  created_at?: string | null;
}

export interface SentimentAggregatePoint {
  timestamp: string;
  avg_sentiment: number;
  news_count: number;
}
