import { useEffect, useState } from "react";
import type { NewsDto } from "../services/api"; // ⬅ USE existing type
import { fetchNewsBySector, fetchRecentNews } from "../services/api";
import type { NewsItem } from "../types"; // ⬅ NEW type for frontend

export function useNews(sectorId?: number | null, limit = 50) {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    const promise =
      sectorId != null
        ? fetchNewsBySector(sectorId)
        : fetchRecentNews(limit);

    promise
      .then((res) => {
        if (!cancelled) {
          // Convert NewsDto[] → NewsItem[]
          const converted: NewsItem[] = res.data.map((n: NewsDto) => ({
            id: n.id,
            source: n.source ?? null,
            url: n.url ?? null,
            title: n.title ?? null,
            content: null, // Backend doesn't supply this in DTO
            published_at: n.published_at ?? null,
            sentiment_score: n.sentiment_score ?? null,
            sentiment_label: n.impact_label ?? null, // match API structure
            sector_id: null,
            processed_at: null,
            tickers: n.tickers,
            impact_confidence: n.impact_confidence,
          }));
          setNews(converted);
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err.message ?? "Failed to load news");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [sectorId, limit]);

  return { news, loading, error };
}
