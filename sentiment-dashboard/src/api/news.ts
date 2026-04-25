// src/api/news.ts

import { apiGet } from "./client";
import type { NewsItem } from "../types";

export async function fetchRecentNews(limit = 50): Promise<NewsItem[]> {
  return apiGet<NewsItem[]>(`/news/recent?limit=${limit}`);
}

export async function fetchNewsBySector(
  sectorId: number,
  limit = 50
): Promise<NewsItem[]> {
  return apiGet<NewsItem[]>(`/news/by-sector/${sectorId}?limit=${limit}`);
}
