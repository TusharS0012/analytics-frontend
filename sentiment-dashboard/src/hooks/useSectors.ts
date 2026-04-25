import { useEffect, useState } from "react";
import type { SectorDto } from "../services/api";
import { fetchSectors } from "../services/api";

export function useSectors() {
  const [sectors, setSectors] = useState<SectorDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetchSectors()
      .then((res) => {
        if (!cancelled) setSectors(res.data); // ✔ correct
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

  return { sectors, loading, error };
}
