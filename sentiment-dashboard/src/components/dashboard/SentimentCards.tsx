// src/components/dashboard/SentimentCards.tsx

import type { FC } from "react";
import { useLatestAggregates } from "../../hooks/useLatestAggregates";
import type { SentimentAggregateLatest } from "../../types";

interface SentimentCardsProps {
  ticker?: string; // optional, since sector-wide cards still work
  sentiment?: number; // optional avg stock sentiment (from dashboard)
}

// Helper to color sentiment cards
function sentimentToColor(score: number): string {
  if (score > 0.3) return "bg-emerald-500/20 border-emerald-500/60";
  if (score > 0.05) return "bg-emerald-500/10 border-emerald-500/30";
  if (score < -0.3) return "bg-rose-500/20 border-rose-500/60";
  if (score < -0.05) return "bg-rose-500/10 border-rose-500/30";
  return "bg-slate-800/60 border-slate-700";
}

const SentimentCards: FC<SentimentCardsProps> = ({ ticker, sentiment }) => {
  const { data, loading, error } = useLatestAggregates(30_000);

  if (loading && data.length === 0) {
    return <p className="text-xs text-slate-500">Loading sentiment...</p>;
  }

  if (error) {
    return (
      <p className="text-xs text-rose-400">
        Failed to load aggregates: {error}
      </p>
    );
  }

  const formatScore = (v: number) => v.toFixed(2);

  return (
    <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-1">
      {/* 🔹 Stock-Specific Sentiment Card (if ticker is passed) */}
      {ticker && (
        <div
          className={`rounded-xl border px-3 py-3 flex flex-col justify-between ${sentimentToColor(
            sentiment ?? 0
          )}`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs uppercase tracking-wide text-slate-400">
              {ticker}
            </span>
            <span className="text-[10px] text-slate-500">Live</span>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-lg font-semibold">
              {sentiment !== undefined ? formatScore(sentiment) : "--"}
            </span>
            <span className="text-[11px] text-slate-400">sentiment</span>
          </div>

          <div className="text-[10px] text-slate-500 mt-1">
            AI-based impact analysis
          </div>
        </div>
      )}

      {/* 🔸 Sector-Wide Aggregated Sentiment Cards */}
      {data.map((row: SentimentAggregateLatest) => (
        <div
          key={row.sector_id}
          className={`rounded-xl border px-3 py-3 flex flex-col justify-between ${sentimentToColor(
            row.avg_sentiment
          )}`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs uppercase tracking-wide text-slate-400">
              {row.sector}
            </span>
            <span className="text-[10px] text-slate-500">
              {row.news_count} news
            </span>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-lg font-semibold">
              {formatScore(row.avg_sentiment)}
            </span>
            <span className="text-[11px] text-slate-400">avg sentiment</span>
          </div>

          <div className="text-[10px] text-slate-500 mt-1">
            {new Date(row.window_start ?? "").toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}{" "}
            –{" "}
            {new Date(row.window_end ?? "").toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default SentimentCards;
