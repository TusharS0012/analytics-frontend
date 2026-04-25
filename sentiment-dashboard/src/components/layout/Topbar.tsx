import { useEffect, useState } from "react";
import type { FC } from "react";
import { useLocation, useParams } from "react-router-dom";

const TopBar: FC = () => {
  const location = useLocation();
  const { sectorId } = useParams<{ sectorId: string }>();
  const [time, setTime] = useState(new Date());

  // Auto-update real-time clock every second
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Page title logic
  const getTitle = () => {
    if (location.pathname === "/") return "📊 Market Overview";
    if (location.pathname.startsWith("/sector/"))
      return `🏢 Sector Analysis #${sectorId}`;
    if (location.pathname.startsWith("/ticker/"))
      return `💹 Ticker Insight: ${location.pathname
        .split("/")[2]
        .toUpperCase()}`;
    return "📁 Dashboard";
  };

  return (
    <header className="h-16 border-b border-slate-800 flex items-center justify-between px-6 bg-slate-950/60 backdrop-blur-xl shadow-lg">
      {/* Left Title Section */}
      <div>
        <h2 className="text-base font-semibold text-slate-100 tracking-tight">
          {getTitle()}
        </h2>
        <p className="text-[11px] text-slate-500">
          AI-powered sentiment, sector trends & trading signals.
        </p>
      </div>

      {/* Right UI (Clock + Avatar Placeholder) */}
      <div className="flex items-center gap-4">
        {/* Real-time Clock */}
        <div className="text-xs text-slate-400 font-mono px-3 py-1.5 rounded-md bg-slate-800/50">
          {time.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          })}
        </div>

        {/* User Avatar Placeholder */}
        <div className="rounded-full bg-slate-800 w-9 h-9 flex items-center justify-center text-slate-300 text-sm shadow-inner cursor-pointer hover:bg-slate-700 transition">
          TS
        </div>
      </div>
    </header>
  );
};

export default TopBar;
