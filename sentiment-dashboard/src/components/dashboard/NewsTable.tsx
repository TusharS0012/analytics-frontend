import type { FC } from "react";
import { useNews } from "../../hooks/useNews";
import type { NewsItem } from "../../types";

interface Props {
  sectorId?: number | null;
  title?: string;
  news?: NewsItem[];
}

function sentimentBadge(score: number | null, label: string | null) {
  if (!label) return null;

  const base = "text-xs px-2 py-0.5 rounded-full border";
  if (label.toLowerCase().includes("bullish"))
    return (
      <span
        className={`${base} bg-green-500/15 text-green-400 border-green-500/50`}
      >
        {score?.toFixed(2)} • {label}
      </span>
    );

  if (label.toLowerCase().includes("bearish"))
    return (
      <span className={`${base} bg-red-500/15 text-red-400 border-red-500/50`}>
        {score?.toFixed(2)} • {label}
      </span>
    );

  return (
    <span className={`${base} bg-gray-700 text-gray-300 border-gray-600`}>
      {score?.toFixed(2) ?? "--"} • Neutral
    </span>
  );
}

const NewsTable: FC<Props> = ({ sectorId, title }) => {
  const { news, loading, error } = useNews(sectorId ?? undefined, 30);

  return (
    <div className="bg-slate-900 rounded-xl border border-slate-800 p-4">
      <div className="flex justify-between items-center mb-3">
        <div>
          <h3 className="text-sm font-semibold">
            {title ?? "Latest News Flow"}
          </h3>
          <p className="text-[11px] text-slate-500">
            Most recent articles with model sentiment attached
          </p>
        </div>
      </div>

      {loading && (
        <p className="text-xs text-slate-500">Loading latest articles...</p>
      )}
      {error && (
        <p className="text-xs text-rose-400">Error loading news: {error}</p>
      )}
      {!loading && news.length === 0 && (
        <p className="text-xs text-slate-500">No news available yet.</p>
      )}

      {news.length > 0 && (
        <div className="mt-2 overflow-x-auto">
          <table className="min-w-full text-xs">
            <thead>
              <tr className="text-slate-400 border-b border-slate-800">
                <th className="py-2 text-left">Headline</th>
                <th className="py-2 text-left">Source</th>
                <th className="py-2 text-left">Sentiment</th>
              </tr>
            </thead>
            <tbody>
              {news.map((item: NewsItem) => (
                <tr
                  key={item.id}
                  className="border-b border-slate-800/60 hover:bg-slate-800/40"
                >
                  <td className="py-2 pr-3">
                    <a
                      href={item.url ?? "#"}
                      target="_blank"
                      rel="noreferrer"
                      className="text-slate-100 hover:text-emerald-400"
                    >
                      {item.title ?? "Untitled"}
                    </a>
                    <div className="text-[11px] text-slate-500 line-clamp-2">
                      {item.content}
                    </div>
                  </td>

                  <td className="py-2 text-slate-400">{item.source ?? ""}</td>

                  <td className="py-2">
                    {sentimentBadge(item.sentiment_score, item.sentiment_label)}
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default NewsTable;
