import type { FC } from "react";
import { useEffect } from "react";

interface TrendingStock {
  ticker: string;
  mentions: number;
  avg_sentiment?: number;
}

interface Props {
  trending: TrendingStock[];
  onSelectTicker: (t: string) => void;
  activeTicker: string;
  isLoading?: boolean; // <-- enable optional loader
}

const TrendingStocksPanel: FC<Props> = ({
  trending = [],
  onSelectTicker,
  activeTicker,
  isLoading = false,
}) => {
  // 🔎 Debug: confirm data is being received
  useEffect(() => {
    console.log("📡 Incoming Trending Data:", trending);
  }, [trending]);

  // ⏳ Loading skeleton (optional)
  if (isLoading) {
    return (
      <div className="animate-pulse text-gray-400 text-sm bg-slate-800 p-4 rounded-lg">
        Loading trending stocks...
      </div>
    );
  }

  // ❌ No data case
  if (!trending?.length) {
    console.warn("⚠ No trending stocks data returned from API.");
    return (
      <div className="text-gray-400 text-sm p-4 bg-slate-900 rounded-lg border border-slate-800">
        No trending stocks available at the moment.
      </div>
    );
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg">
      <h3 className="text-lg font-semibold mb-3 text-slate-100 flex items-center">
        🔥 Trending Stocks
      </h3>

      <ul className="space-y-2">
        {trending.map((item, idx) => {
          const isActive = activeTicker === item.ticker;
          const sentiment = item.avg_sentiment ?? 0;

          return (
            <li
              key={idx}
              onClick={() => onSelectTicker(item.ticker)}
              className={`flex justify-between items-center p-3 rounded-md cursor-pointer
                transition-all duration-200 border border-transparent
                hover:border-slate-700 hover:bg-slate-800 hover:scale-[1.01]
                ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md shadow-blue-400/20"
                    : "bg-slate-800 text-gray-200"
                }`}
            >
              {/* Left: Ticker */}
              <span className="font-semibold text-sm tracking-wide">
                {item.ticker}
              </span>

              {/* Right: Mentions + sentiment */}
              <div className="text-xs flex flex-col text-right">
                <span className="text-gray-400">{item.mentions} mentions</span>

                {item.avg_sentiment !== undefined && (
                  <span
                    className={`font-semibold ${
                      sentiment > 0.15
                        ? "text-green-400"
                        : sentiment < -0.15
                        ? "text-red-400"
                        : "text-yellow-400"
                    }`}
                  >
                    {sentiment > 0
                      ? `↑ ${sentiment.toFixed(2)}`
                      : `↓ ${sentiment.toFixed(2)}`}
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default TrendingStocksPanel;
