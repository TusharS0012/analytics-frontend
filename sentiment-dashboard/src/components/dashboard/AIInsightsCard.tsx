import type { FC } from "react";

interface Props {
  ticker: string;
  avgSentiment?: number;
  news?: any[];
  label?: string;
  confidence?: number;
}

const AIInsightsCard: FC<Props> = ({
  ticker,
  news = [],
  label = "Neutral",
  confidence = 0,
}) => {
  if (!news || news.length === 0) return null;

  const latest = news[0];

  // Color mapping for sentiment badges
  const getColor = (label: string) => {
    switch (label?.toLowerCase()) {
      case "bullish":
        return "text-emerald-400 bg-emerald-900/30 border-emerald-600";
      case "bearish":
        return "text-red-400 bg-red-900/30 border-red-600";
      default:
        return "text-slate-300 bg-slate-800/50 border-slate-600";
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 shadow-lg h-full flex flex-col">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-lg font-semibold tracking-wide">
          💡 AI Market Insight
        </h3>
        {label && (
          <span
            className={`px-2 py-1 text-xs rounded-md border ${getColor(label)}`}
          >
            {label}
          </span>
        )}
      </div>

      <p className="font-medium text-md leading-snug mb-2">{latest.title}</p>

      <p className="text-sm text-slate-300 line-clamp-4">
        {latest.impact_summary ||
          "AI could not generate insight for this article."}
      </p>

      <div className="mt-auto pt-3 text-xs text-slate-500 border-t border-slate-700">
        <p>
          Ticker: <span className="text-slate-200">{ticker}</span>
        </p>
        <p>
          Confidence:{" "}
          <span className="text-slate-200">
            {(confidence || latest.impact_confidence)?.toFixed(2)}
          </span>
        </p>
        {latest.published_at && (
          <p>Published: {new Date(latest.published_at).toLocaleString()}</p>
        )}
      </div>
    </div>
  );
};

export default AIInsightsCard;
