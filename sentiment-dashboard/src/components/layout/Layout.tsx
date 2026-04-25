// src/components/layout/Layout.tsx

import type { FC, ReactNode } from "react";
import Sidebar from "./Sidebar";
import TopBar from "./Topbar";

interface LayoutProps {
  children: ReactNode;
}

const Layout: FC<LayoutProps> = ({ children }) => {
  return (
    <div className="h-screen w-screen bg-slate-950 text-slate-100 flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <TopBar />
        <main className="flex-1 overflow-y-auto px-4 py-4 bg-slate-950">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
