import type { FC } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceLine,
} from "recharts";
import { useHistoricalSentiment } from "../../hooks/useHistoricalSentiment";
import type { SentimentAggregatePoint } from "../../types";

interface Props {
  sectorId: number | null;
  sectorName?: string;
}

const SentimentHistoryChart: FC<Props> = ({ sectorId, sectorName }) => {
  const { data } = useHistoricalSentiment(sectorId);

  // 🔹 Formatting data for chart
  const formatted = (data ?? [])
    .slice()
    .reverse()
    .map((p: SentimentAggregatePoint) => ({
      time: new Date(p.timestamp).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      avg_sentiment: p.avg_sentiment,
      news_count: p.news_count,
    }));

  return (
    <div className="bg-slate-900 rounded-xl border border-slate-800 p-4 h-72 flex flex-col shadow-lg">
      <div className="flex justify-between items-center mb-2">
        <div>
          <h3 className="text-sm font-semibold text-white">
            📈 Sentiment Trend{" "}
            {sectorName && (
              <span className="text-slate-400">({sectorName})</span>
            )}
          </h3>
          <p className="text-[11px] text-slate-500">
            Aggregated sector sentiment over time
          </p>
        </div>
      </div>

      {/* 🔹 Render chart */}
      {formatted.length > 0 && (
        <div className="flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={formatted}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />

              <XAxis
                dataKey="time"
                tick={{ fontSize: 10, fill: "#64748b" }}
                tickLine={false}
              />
              <YAxis
                domain={[-1, 1]}
                tick={{ fontSize: 10, fill: "#64748b" }}
                tickLine={false}
              />

              {/* 📌 Zero baseline reference */}
              <ReferenceLine y={0} stroke="#64748b" strokeDasharray="4 4" />

              <Tooltip
                contentStyle={{
                  backgroundColor: "#020617",
                  borderColor: "#1e293b",
                  fontSize: 11,
                  borderRadius: "6px",
                }}
              />

              {/* 📈 Sentiment Line (green gradient) */}
              <Line
                type="monotone"
                dataKey="avg_sentiment"
                stroke="#22c55e"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default SentimentHistoryChart;
