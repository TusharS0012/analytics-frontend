// src/pages/DashboardPage.tsx
import type { FC } from "react";
import { useEffect, useState } from "react";

import { fetchDashboardOverview } from "../services/api";
import { useTrendingStocks } from "../hooks/useTrendingStocks";

import SentimentCards from "../components/dashboard/SentimentCards";
import AIInsightsCard from "../components/dashboard/AIInsightsCard";
import NewsTable from "../components/dashboard/NewsTable";
import TrendingStocksPanel from "../components/dashboard/TrendingStocksPanel";

const DashboardPage: FC = () => {
  const { trending, loading: trendingLoading, error } = useTrendingStocks();
  const [selectedTicker, setSelectedTicker] = useState<string>("");
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [ loading, setLoading] = useState<boolean>(false);

  // 🔹 Auto-select first trending stock when loaded
  useEffect(() => {
    if (!selectedTicker && trending.length > 0) {
      setSelectedTicker(trending[0].ticker);
    }
  }, [trending]);

  // 🔹 Fetch dashboard data when ticker changes
  useEffect(() => {
    if (!selectedTicker) return;
    setLoading(true);

    fetchDashboardOverview(selectedTicker)
      .then((res) => setDashboardData(res.data))
      .catch((err) => console.error("⛔ Dashboard fetch error:", err))
      .finally(() => setLoading(false));
  }, [selectedTicker]);

  return (
    <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-slate-900 text-white min-h-screen">
      {/* 🧊 Trending Stocks Sidebar */}
      <aside className="col-span-12 md:col-span-3 bg-slate-800 rounded-xl p-4 shadow-lg max-h-screen overflow-y-auto">
        <h2 className="text-lg font-bold mb-3">🔥 Trending Stocks</h2>

        {trendingLoading && (
          <p className="text-gray-400">Loading trending stocks...</p>
        )}
        {error && <p className="text-red-400">{error}</p>}

        <TrendingStocksPanel
          trending={trending}
          onSelectTicker={setSelectedTicker}
          activeTicker={selectedTicker}
        />
      </aside>

      {/* 🏛 Main Dashboard Content */}
      <main className="col-span-12 md:col-span-9 space-y-6">
        {loading && <p className="text-gray-400">Loading dashboard...</p>}
        {/* 🎯 Sentiment Cards */}
        <div className="bg-slate-800 p-4 rounded-xl shadow-lg">
          <SentimentCards
            ticker={selectedTicker}
            sentiment={dashboardData?.avg_sentiment}
          />
        </div>

        {/* 💡 AI Insights Card */}
        <div className="bg-slate-800 p-4 rounded-xl shadow-lg">
          <AIInsightsCard
            ticker={selectedTicker}
            avgSentiment={dashboardData?.avg_sentiment}
            news={dashboardData?.news}
          />
        </div>
        
        {/* 📰 News Table */}
        <section className="bg-slate-800 rounded-xl p-4 shadow-lg">
          <NewsTable
            title={`Latest News`}
            news={dashboardData?.news || []}
          />
        </section>
      </main>
    </div>
  );
};

export default DashboardPage;
