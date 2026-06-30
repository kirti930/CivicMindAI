import VisionAgent from "./pages/VisionAgent";
import Sidebar from "./components/Sidebar";
import DigitalTwin from "./pages/DigitalTwin";
import { useEffect } from "react";
import { useDashboardStore } from "./store/useDashboardStore";
import CopilotChat from "./features/copilot/components/CopilotChat";
import { useMapStore } from "./features/digital-twin/store/useMapStore";
import RecentReports from "./components/RecentReports";
import AnalyticsDashboard from "./features/analytics/components/AnalyticsDashboard";
function App() {
 const reports = useMapStore((state) => state.reports);

const total = reports.length;

const resolved = reports.filter(
  (r) => r.workflow_status === "resolved"
).length;

const critical = reports.filter(
  (r) => r.impact_metrics?.priority === "Critical"
).length;

const accuracy =
  total > 0
    ? (
        reports.reduce(
          (sum, r) => sum + (r.ai_analysis?.confidence_score || 0),
          0
        ) /
        total *
        100
      ).toFixed(1)
    : "0.0";

    const subscribeToReports = useMapStore(
  (state) => state.subscribeToReports
);

useEffect(() => {
  const unsubscribe = subscribeToReports();

  return () => {
    if (unsubscribe) unsubscribe();
  };
}, [subscribeToReports]);

  return (
  <div className="flex bg-slate-50 min-h-screen">

    {/* Sidebar */}
    <Sidebar />

    {/* Main Content */}
    <div className="ml-72 flex-1">

      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between">
          

          <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
            AI Powered Civic Governance
          </span>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-10 text-white shadow-xl">
          <h1 className="text-5xl font-bold mb-4">
           🚀 CivicMind AI
          </h1>

          <p className="text-xl text-blue-100 max-w-2xl">
            AI-powered platform for detecting, prioritizing and visualizing civic infrastructure issues using Vision AI, Impact Scoring, Digital Twin Mapping and an Intelligent Civic Copilot.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">

<span className="bg-white/20 px-4 py-2 rounded-full">
🤖 Vision AI
</span>

<span className="bg-white/20 px-4 py-2 rounded-full">
📊 Impact Engine
</span>

<span className="bg-white/20 px-4 py-2 rounded-full">
🗺 Digital Twin
</span>

<span className="bg-white/20 px-4 py-2 rounded-full">
💬 Civic Copilot
</span>

</div>
        </div>
      </section>

      {/* Statistics */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-6 mb-8">

          <div className="bg-white rounded-2xl p-6 shadow">
            <h3 className="text-slate-500">📄 Total Reports</h3>
            <p className="text-3xl font-bold">{total}</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow">
            <h3 className="text-slate-500">✅ Resolved</h3>
            <p className="text-3xl font-bold text-green-600">{resolved}</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow">
            <h3 className="text-slate-500">🚨 Critical Issues</h3>
            <p className="text-3xl font-bold text-red-600">{critical}</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow">
            <h3 className="text-slate-500">🤖 AI Accuracy</h3>
            <p className="text-3xl font-bold text-blue-600">{accuracy}%</p>
          </div>

        </div>
      </section>
<section className="max-w-7xl mx-auto px-6 mb-8">
  <AnalyticsDashboard />
</section>


      {/* Vision Agent */}
      <section className="max-w-7xl mx-auto px-6 pb-10">

   <VisionAgent />

<div className="flex gap-6 mb-4 text-sm">
  <div className="flex items-center gap-2">
    <div className="w-3 h-3 rounded-full bg-red-500"></div>
    Critical
  </div>

  <div className="flex items-center gap-2">
    <div className="w-3 h-3 rounded-full bg-orange-500"></div>
    High
  </div>

  <div className="flex items-center gap-2">
    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
    Medium
  </div>

  <div className="flex items-center gap-2">
    <div className="w-3 h-3 rounded-full bg-green-500"></div>
    Low
  </div>
</div>
{/* Recent Reports */}
<section className="max-w-7xl mx-auto px-6 mb-8">
  <RecentReports />
</section>
   <div id="digital-twin" className="mt-16">
  <DigitalTwin />
  
  <CopilotChat />
</div>

</section>
<footer className="bg-slate-900 text-white mt-12">
  <div className="max-w-7xl mx-auto py-8 text-center">

    <h3 className="text-xl font-bold">
      CivicMind AI
    </h3>

    <p className="text-slate-400 mt-2">
      AI Powered Civic Governance Platform
    </p>

    <div className="flex justify-center gap-6 mt-4 text-sm text-slate-500">
      <span>React</span>
      <span>Firebase</span>
      <span>Leaflet</span>
      <span>Recharts</span>
    </div>

    <p className="text-slate-500 text-xs mt-5">
      Built for Hackathon 2026
    </p>

  </div>
</footer>
    </div>

  </div>
);
}

export default App;