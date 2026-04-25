// src/pages/SectorDetailPage.tsx
import type { FC } from "react";
import  { useMemo } from "react";
import { useParams } from "react-router-dom";
import { useSectors } from "../hooks/useSectors";
import SentimentHistoryChart from "../components/dashboard/SentimentHistory";
import NewsTable from "../components/dashboard/NewsTable";

const SectorDetailPage: FC = () => {
  const params = useParams<{ sectorId: string }>();
  const sectorId = params.sectorId ? Number(params.sectorId) : null;
  const { sectors } = useSectors();

  const sectorName = useMemo(
    () => sectors.find((s) => s.id === sectorId)?.name,
    [sectors, sectorId]
  );

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-sm font-semibold text-slate-100">
          {sectorName ?? "Sector"} Sentiment
        </h2>
        <p className="text-xs text-slate-500">
          Intraday sentiment evolution and most recent news flow for this
          sector.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <SentimentHistoryChart
            sectorId={sectorId}
            sectorName={sectorName ?? undefined}
          />
        </div>
        <div>
          <NewsTable
            sectorId={sectorId ?? undefined}
            title={`News – ${sectorName ?? "Sector"}`}
          />
        </div>
      </div>
    </div>
  );
};

export default SectorDetailPage;
