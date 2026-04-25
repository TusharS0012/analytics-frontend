// src/hooks/useSectorSummary.ts
import { useEffect, useState } from "react";
import type { SectorSummaryDto } from "../services/api";
import { fetchSectorSummary } from "../services/api";

export function useSectorSummary() {
  const [data, setData] = useState<SectorSummaryDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetchSectorSummary()
      .then((res) => {
        if (!cancelled) setData(res.data);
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
  }, []);

  return { data, loading, error };
}
