import { useMapStore } from "../features/digital-twin/store/useMapStore";
import { formatDistanceToNow } from "date-fns";

export default function RecentReports() {
 const reports = useMapStore((state) => state.reports);

  const recentReports = [...reports]
    .sort((a, b) => {
      return (
        (b.created_at?.seconds || 0) -
        (a.created_at?.seconds || 0)
      );
    })
    .slice(0, 3);

  const badgeColor = (priority) => {
    switch (priority) {
      case "Critical":
        return "bg-red-500";
      case "High":
        return "bg-orange-500";
      case "Medium":
        return "bg-yellow-500";
      default:
        return "bg-green-500";
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow p-6">

      <h2 className="text-2xl font-bold mb-5">
        Recent Reports
      </h2>

      <div className="space-y-4">

        {recentReports.map((report) => (

          <div
            key={report.id}
            className="flex justify-between items-center border-b pb-3"
          >

            <div>

              <h3 className="font-semibold text-lg flex items-center gap-2">
  {report.ai_analysis?.category === "road_infrastructure" && "🛣️"}
  {report.ai_analysis?.category === "water" && "💧"}
  {report.ai_analysis?.category === "sanitation" && "🗑️"}
  {report.ai_analysis?.category === "utilities" && "💡"}

  {report.ai_analysis?.issue_type}
</h3>

              <p className="text-sm text-slate-500 capitalize">
  {report.location?.address} • {report.ai_analysis?.category?.replace("_"," ")}
</p>

              <p className="text-xs text-slate-400">

                {report.created_at
                  ? formatDistanceToNow(
                      report.created_at.toDate(),
                      { addSuffix: true }
                    )
                  : "Just now"}

              </p>

            </div>

            <span
              className={`text-white text-xs px-3 py-1 rounded-full ${badgeColor(
                report.impact_metrics?.priority
              )}`}
            >
              {report.impact_metrics?.priority}
            </span>

          </div>

        ))}

      </div>

    </div>
  );
}