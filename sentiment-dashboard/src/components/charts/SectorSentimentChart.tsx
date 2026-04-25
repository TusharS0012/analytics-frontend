// src/components/dashboard/SectorSentimentChart.tsx
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";

export interface SectorChartPoint {
  name: string; // Sector name for x-axis
  avg_sentiment: number; // y-axis
  news_count: number; // optional
}

interface Props {
  data: SectorChartPoint[];
}

const SectorSentimentChart: React.FC<Props> = ({ data }) => {
  const formattedData = data.map((item) => ({
    ...item,
    avg_sentiment: Number(item.avg_sentiment) || 0,
  }));

  return (
    <div className="bg-white border rounded-lg shadow-sm p-4 h-[360px]">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-gray-800">
          Sector Sentiment (Last Window)
        </h2>
        <span className="text-xs text-gray-500">
          Score range: -1 (bearish) to +1 (bullish)
        </span>
      </div>

      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={formattedData} barSize={32}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />

          <XAxis
            dataKey="name"
            tick={{ fontSize: 11 }}
            tickMargin={8}
            axisLine={false}
          />

          <YAxis domain={[-1, 1]} tick={{ fontSize: 11 }} axisLine={false} />

          <Tooltip
            formatter={(value: any, name: any) => {
              if (name === "avg_sentiment")
                return [value.toFixed(2), "Avg Sentiment"];
              if (name === "news_count") return [value, "News Count"];
              return [value, name];
            }}
          />

          <Bar dataKey="avg_sentiment" radius={[6, 6, 0, 0]}>
            {formattedData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={
                  entry.avg_sentiment > 0.15
                    ? "#22c55e" // Bullish (Green)
                    : entry.avg_sentiment < -0.15
                    ? "#ef4444" // Bearish (Red)
                    : "#64748b" // Neutral (Gray)
                }
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SectorSentimentChart;
