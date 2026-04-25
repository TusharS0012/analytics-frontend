// src/hooks/useHistoricalSentiment.ts
import { useEffect, useState } from "react";
import type { SentimentAggregatePoint } from "../types";
import { fetchSectorHistory } from "../services/api"; // ⬅ correct import

export function useHistoricalSentiment(sectorId: number | null) {
  const [data, setData] = useState<SentimentAggregatePoint[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!sectorId) return;

    let cancelled = false;
    setLoading(true);

    fetchSectorHistory(sectorId)
      .then((res) => {
        if (!cancelled) setData(res.data); // correct
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [sectorId]);

  return { data, loading, error };
}
