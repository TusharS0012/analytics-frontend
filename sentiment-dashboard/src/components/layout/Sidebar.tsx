// src/components/layout/Sidebar.tsx

import type { FC } from "react";
import { Link, useLocation } from "react-router-dom";
import { useSectors } from "../../hooks/useSectors";
import { LayoutDashboard } from "lucide-react";

const Sidebar: FC = () => {
  const location = useLocation();
  const { sectors } = useSectors();

  return (
    <aside className="w-64 bg-slate-950 border-r border-slate-800 text-slate-100 flex flex-col">
      {/* Brand / Header */}
      <div className="px-5 py-5 border-b border-slate-800">
        <h1 className="text-xl font-bold tracking-tight text-slate-50">
          SentimentIQ
        </h1>
        <p className="text-[11px] text-slate-500">
          AI-driven Market Intelligence
        </p>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
        {/* Overview */}
        <div>
          <p className="text-[11px] uppercase font-semibold text-slate-500 mb-2 px-2 tracking-wide">
            Overview
          </p>
          <Link
            to="/"
            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm transition 
              ${
                location.pathname === "/"
                  ? "bg-slate-800 text-white shadow-sm"
                  : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
              }`}
          >
            <LayoutDashboard size={15} />
            Dashboard
          </Link>
        </div>

        {/* Sectors */}
        <div>
          <p className="text-[11px] uppercase font-semibold text-slate-500 mb-2 px-2 tracking-wide">
            Sectors
          </p>
          <div className="space-y-1 max-h-[300px] overflow-y-auto pr-1 custom-scrollbar">
            {sectors.map((sector) => (
              <Link
                key={sector.id}
                to={`/sector/${sector.id}`}
                className={`block px-3 py-1.5 rounded-md text-xs transition
                  ${
                    location.pathname === `/sector/${sector.id}`
                      ? "bg-slate-800 text-white shadow-sm"
                      : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                  }`}
              >
                {sector.name}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-slate-800 text-[11px] text-slate-500">
        © {new Date().getFullYear()} • SentimentIQ
        <br />
        <span className="text-[10px]">AI Market Analytics</span>
      </div>
    </aside>
  );
};

export default Sidebar;
