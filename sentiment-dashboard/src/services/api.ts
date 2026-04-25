// src/api.ts
import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:8000/api",
});

// ========== DTO (TypeScript Interfaces) ==========
export interface AggregateDto {
  sector_id: number;
  sector: string;
  avg_sentiment: number;
  news_count: number;
  window_start?: string;
  window_end?: string;
}

export interface DashboardOverviewDto {
  ticker: string;
  avg_sentiment: number;
  impact_confidence: number;
  sentiment_label: string;
  news: NewsDto[];
  spotlight: SpotlightDto[];
  trending: { ticker: string; mentions: number }[];
}

export interface NewsDto {
  id: number;
  title: string;
  source: string;
  url: string;
  published_at: string;
  sentiment_score: number;
  impact_label: string;
  impact_confidence?: number;
  tickers?: string[];
}

export interface SpotlightDto {
  id: number;
  title: string;
  tickers: string[];
  sentiment: number;
  impact_label: string;
  impact_confidence: number;
  impact_summary: string;
  published_at: string;
  source?: string;
  image_url?: string;
}

export interface TopStocksDto {
  top_bullish: { ticker: string; avg_sentiment: number; mentions: number }[];
  top_bearish: { ticker: string; avg_sentiment: number; mentions: number }[];
}

export interface HotStockDto {
  ticker: string;
  mentions: number;
  avg_sentiment: number;
}
export interface SectorDto {
  id: number;
  name: string;
  description?: string | null;
  created_at?: string | null;
}
export interface SectorSummaryDto {
  sector: string;
  avg_sentiment: number;
  news_count: number;
}

// ========== API Calls ==========

// 📰 News
export const fetchRecentNews = (limit = 50) =>
  api.get<NewsDto[]>(`/news/recent?limit=${limit}`);

// 📊 Sector Aggregates
export const fetchLatestAggregates = () =>
  api.get<AggregateDto[]>(`/aggregates/latest`);

// 🧠 Dashboard Overview
export const fetchDashboardOverview = (ticker: string) =>
  api.get<DashboardOverviewDto>(`/dashboard/overview?ticker=${ticker}`);

// 🚨 Spotlight Signals
export const fetchSpotlightSignals = () =>
  api.get<{ results: SpotlightDto[] }>(`/signals/spotlight`);

// 🔥 Top Bullish/Bearish Stocks
export const fetchTopStocks = () =>
  api.get<TopStocksDto>(`/insights/top-stocks`);

// 📈 Most Mentioned Stocks
export const fetchHotStocks = () => api.get<HotStockDto[]>(`/signals/hot`);

// 🗂 Sector Summary
export const fetchSectorSummary = () =>
  api.get<SectorSummaryDto[]>(`/insights/sector-summary`);

// Fetch historical sentiment for sector
export const fetchSectorHistory = (sectorId: number) =>
  api.get(`/aggregates/historical/${sectorId}`);

// Fetch sector-specific news
export const fetchNewsBySector = (sectorId: number) =>
  api.get(`/news/by-sector/${sectorId}`);

// 📌 Fetch all sectors
export const fetchSectors = () => api.get<SectorDto[]>(`/sectors`);
