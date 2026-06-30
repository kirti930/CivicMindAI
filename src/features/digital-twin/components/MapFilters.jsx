import React from 'react';
import { useMapStore } from '../store/useMapStore';

export default function MapFilters() {
  const { filters, setFilter } = useMapStore();

  return (
    <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-slate-200 flex flex-wrap gap-4 w-[calc(100%-2rem)] md:w-auto">
      
      <div className="flex flex-col">
        <label className="text-xs font-semibold text-slate-500 uppercase mb-1">Category</label>
        <select 
          className="bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2 outline-none"
          value={filters.category}
          onChange={(e) => setFilter('category', e.target.value)}
        >
          <option value="all">All Infrastructure</option>
          <option value="road_infrastructure">Roads & Streets</option>
          <option value="sanitation">Sanitation</option>
          <option value="utilities">Utilities</option>
        </select>
      </div>

      <div className="flex flex-col">
        <label className="text-xs font-semibold text-slate-500 uppercase mb-1">Severity</label>
        <select 
          className="bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2 outline-none"
          value={filters.severity}
          onChange={(e) => setFilter('severity', e.target.value)}
        >
          <option value="all">All Severities</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      <div className="flex flex-col">
        <label className="text-xs font-semibold text-slate-500 uppercase mb-1">Status</label>
        <select 
          className="bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2 outline-none"
          value={filters.status}
          onChange={(e) => setFilter('status', e.target.value)}
        >
          <option value="all">All Statuses</option>
          <option value="open">Open</option>
          <option value="escalated">Escalated</option>
          <option value="resolved">Resolved</option>
        </select>
      </div>
    </div>
  );
}