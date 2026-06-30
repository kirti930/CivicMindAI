import {
  LayoutDashboard,
  FileText,
  Map,
  Brain,
  Bot,
  AlertTriangle,
} from "lucide-react";

export default function Sidebar() {
  const menu = [
    { icon: LayoutDashboard, label: "Dashboard" },
    { icon: FileText, label: "Reports" },
    { icon: Map, label: "Digital Twin" },
    { icon: Brain, label: "Vision Agent" },
    { icon: AlertTriangle, label: "Impact Engine" },
    { icon: Bot, label: "Civic Copilot" },
  ];

  return (
    <div className="w-72 bg-slate-900 text-white min-h-screen p-6 fixed left-0 top-0">

      <h1 className="text-3xl font-bold text-blue-400 mb-10">
        CivicMind AI
      </h1>

      <div className="space-y-3">
        {menu.map((item, index) => {
          const Icon = item.icon;

          return (
            <button
              key={index}
              className="w-full flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-slate-800 transition"
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-12 bg-blue-600 rounded-xl p-4">
        <p className="font-semibold">
          AI Accuracy
        </p>

        <h2 className="text-3xl font-bold mt-2">
          94%
        </h2>
      </div>

    </div>
  );
}