import { useEffect, useState } from "react";
import { fetchRecentNews } from "../services/api"; // your existing API
import type { NewsDto } from "../services/api"; // 🟢 Use existing type
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

const News: React.FC = () => {
  const [news, setNews] = useState<NewsDto[]>([]); // 🟢 Use NewsDto here

  useEffect(() => {
    const loadData = async () => {
      const res = await fetchRecentNews(50);
      setNews(res.data); // 🟢 Now TypeScript is happy
    };
    loadData();
  }, []);

  const sentimentBadge = (label: string, score: number) => {
    if (label?.toLowerCase() === "bullish" || score > 0.15)
      return (
        <span className="flex items-center gap-1 text-emerald-400 bg-emerald-900/30 px-2 py-1 rounded-md text-xs">
          <TrendingUp size={14} /> Bullish
        </span>
      );
    if (label?.toLowerCase() === "bearish" || score < -0.15)
      return (
        <span className="flex items-center gap-1 text-red-400 bg-red-900/30 px-2 py-1 rounded-md text-xs">
          <TrendingDown size={14} /> Bearish
        </span>
      );
    return (
      <span className="flex items-center gap-1 text-slate-400 bg-slate-800/40 px-2 py-1 rounded-md text-xs">
        <Minus size={14} /> Neutral
      </span>
    );
  };

  return (
    <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-lg">
      <h2 className="text-lg font-semibold mb-4 text-white">
        📰 Latest Market News
      </h2>

      <table className="w-full text-sm text-slate-300">
        <thead className="border-b border-slate-700 text-slate-400">
          <tr>
            <th className="py-2 text-left">Headline</th>
            <th>Source</th>
            <th>Published</th>
            <th>Sentiment</th>
          </tr>
        </thead>
        <tbody>
          {news.map((item) => (
            <tr
              key={item.id}
              className="border-b border-slate-800 hover:bg-slate-800/40 transition"
            >
              <td className="py-2">
                {item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline text-blue-300"
                  >
                    {item.title}
                  </a>
                ) : (
                  item.title
                )}
              </td>
              <td>{item.source || "Unknown"}</td>
              <td>
                {new Date(item.published_at).toLocaleString(undefined, {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </td>
              <td>
                {sentimentBadge(item.impact_label, item?.sentiment_score)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default News;
