import React from 'react';
import { formatReportTime } from '../utils/mapHelpers';

export default function ReportInfoWindow({ report }) {
  const ai = report.ai_analysis || {};
  const impact = report.impact_metrics || {};
  const media = report.media || {};

  return (
    <div className="w-72 md:w-80 p-1 flex flex-col font-sans">
      {media.original_image_url && (
        <div className="w-full h-32 mb-3 rounded-lg overflow-hidden relative">
          <img 
            src={media.original_image_url} 
            alt={ai.issue_type || "Civic Issue"} 
            className="w-full h-full object-cover"
          />
          <div className="absolute top-2 right-2 bg-black/70 backdrop-blur text-white text-xs font-bold px-2 py-1 rounded">
            Score: {impact.final_impact_score || 'N/A'}
          </div>
        </div>
      )}
      
      <h3 className="text-lg font-bold text-slate-800 mb-1 leading-tight">
        {ai.issue_type || 'Unclassified Issue'}
      </h3>
      
      <p className="text-xs text-slate-500 mb-3">
        {formatReportTime(report.created_at)}
      </p>

      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="bg-slate-50 p-2 rounded border border-slate-100">
          <p className="text-[10px] uppercase font-bold text-slate-400">Severity</p>
          <p className="text-sm font-semibold text-slate-700 capitalize">{ai.severity || 'Unknown'}</p>
        </div>
        <div className="bg-slate-50 p-2 rounded border border-slate-100">
          <p className="text-[10px] uppercase font-bold text-slate-400">Status</p>
          <p className="text-sm font-semibold text-slate-700 capitalize">{report.workflow_status || 'Open'}</p>
        </div>
      </div>

      <div className="w-full bg-slate-100 rounded-full h-1.5 mb-1">
        <div 
          className="bg-blue-500 h-1.5 rounded-full" 
          style={{ width: `${(ai.confidence_score || 0) * 100}%` }}
        ></div>
      </div>
      <p className="text-[10px] text-right text-slate-500 font-medium mb-3">
        AI Confidence: {Math.round((ai.confidence_score || 0) * 100)}%
      </p>

      <button className="w-full py-2 bg-slate-800 hover:bg-slate-900 text-white text-sm font-semibold rounded-lg transition-colors">
        View Full Report
      </button>
    </div>
  );
}