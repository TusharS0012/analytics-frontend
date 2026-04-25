// src/App.tsx

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import DashboardPage from "./pages/Dashboard";
import SectorDetailPage from "./pages/SectorDetailPage";

function App() {
  return (
    <BrowserRouter>
      {/* 🧭 Full App Layout: Sidebar + TopBar + Main */}
      <Layout>
        {/* 🚦 Main Routing Area */}
        <main className="min-h-screen bg-slate-900 text-slate-100 flex flex-col px-4 sm:px-6 lg:px-10 w-full">
          {/* ℹ Dynamic Routed Pages */}
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/sector/:sectorId" element={<SectorDetailPage />} />
          </Routes>
        </main>
      </Layout>
    </BrowserRouter>
  );
}

export default App;