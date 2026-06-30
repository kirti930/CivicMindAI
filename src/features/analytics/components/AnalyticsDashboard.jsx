import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import { prepareAnalytics } from "../utils/analytics";
import { useMapStore } from "../../digital-twin/store/useMapStore";

const COLORS = [
  "#3B82F6",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#8B5CF6",
];

export default function AnalyticsDashboard() {

  const reports = useMapStore((state) => state.reports);

  const data = prepareAnalytics(reports);

  const categoryData = Object.entries(data.category).map(([name, value]) => ({
    name,
    value,
  }));

const totalReports = reports.length;

const criticalReports = reports.filter(
  (r) => r.impact_metrics?.priority === "Critical"
).length;

const avgImpact =
  totalReports > 0
    ? (
        reports.reduce(
          (sum, r) => sum + (r.impact_metrics?.final_impact_score || 0),
          0
        ) / totalReports
      ).toFixed(0)
    : 0;

const categories = new Set(
  reports.map((r) => r.ai_analysis?.category)
).size;

  const severityData = Object.entries(data.severity).map(([name, value]) => ({
    name,
    value,
  }));

  return (
    <div className="mt-10">

      <>
<h2 className="text-3xl font-extrabold mb-2">
  📊 City Analytics Overview
</h2>

<p className="text-slate-500 mb-8">
  Live insights generated from AI-detected civic issues across the city.
</p>
</>
<div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">

  <div className="bg-blue-50 rounded-xl p-6 shadow">
    <p className="text-sm text-slate-500">
      📄 Reports
    </p>

    <h2 className="text-3xl font-bold text-blue-600">
      {totalReports}
    </h2>
  </div>

  <div className="bg-red-50 rounded-xl p-5 shadow">
    <p className="text-sm text-slate-500">
      🚨 Critical
    </p>

    <h2 className="text-3xl font-bold text-red-600">
      {criticalReports}
    </h2>
  </div>

  <div className="bg-green-50 rounded-xl p-5 shadow">
    <p className="text-sm text-slate-500">
      📊 Avg Impact
    </p>

    <h2 className="text-3xl font-bold text-green-600">
      {avgImpact}
    </h2>
  </div>

  <div className="bg-purple-50 rounded-xl p-5 shadow">
    <p className="text-sm text-slate-500">
      🏷 Categories
    </p>

    <h2 className="text-3xl font-bold text-purple-600">
      {categories}
    </h2>
  </div>

</div>
      <div className="grid lg:grid-cols-2 gap-8">

        {/* Category Chart */}

        <div className="bg-white rounded-2xl shadow p-6">

          <h3 className="font-bold text-lg mb-4">
            Reports by Category
          </h3>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>

              <Pie
                data={categoryData}
                dataKey="value"
                outerRadius={100}
                label
              >
                {categoryData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>

              <Tooltip />

            </PieChart>
          </ResponsiveContainer>

        </div>

        {/* Severity Chart */}

        <div className="bg-white rounded-2xl shadow p-6">

          <h3 className="font-bold text-lg mb-4">
            Severity Distribution
          </h3>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={severityData}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="name" />

              <YAxis />

              <Tooltip />

              <Bar dataKey="value" fill="#2563EB" />

            </BarChart>
          </ResponsiveContainer>

        </div>

      </div>

    </div>
  );
}