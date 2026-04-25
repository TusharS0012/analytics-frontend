import { useEffect, useState } from "react";
import { api } from "../services/api"; // FIXED import

interface TrendingStock {
  ticker: string;
  mentions: number;
  avg_sentiment: number;
}

export const useTrendingStocks = () => {
  const [trending, setTrending] = useState<TrendingStock[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTrendingStocks = async () => {
      try {
        console.log("📡 Fetching trending stocks...");
        const res = await api.get<TrendingStock[]>(`/signals/hot`);
        setTrending(res.data);
      } catch (err) {
        console.error("⛔ Trending fetch error:", err);
        setError("Failed to load trending stocks");
      } finally {
        setLoading(false);
      }
    };

    fetchTrendingStocks();
  }, []);

  return { trending, loading, error };
};
