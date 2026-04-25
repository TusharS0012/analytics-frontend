import { useEffect, useState } from "react";
import type { SentimentAggregateLatest } from "../types";
import { fetchLatestAggregates } from "../services/api";

export function useLatestAggregates(pollMs = 30000) {
  const [data, setData] = useState<SentimentAggregateLatest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        await fetchLatestAggregates().then((res) => {
          if (!cancelled) setData(res.data);
        });
      } catch (err: any) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    const id = setInterval(load, pollMs);

    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [pollMs]);

  return { data, loading, error };
}
