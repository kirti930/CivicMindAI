import React, { useEffect, useState } from 'react';
// import ResolutionWorkflow from "../../../components/ResolutionWorkflow";
export default function AnalysisDashboard({ data, image }) {
  const [previewUrl, setPreviewUrl] = useState(null);
  const aiData = data.ai_analysis;
const impact = data.impact_metrics;
  // Generate a local preview URL for immediate display
  useEffect(() => {
    if (image) {
      const url = URL.createObjectURL(image);
      setPreviewUrl(url);
      return () => URL.revokeObjectURL(url);
    }
  }, [image]);

  const getSeverityColor = (severity) => {
    const s = severity?.toLowerCase() || '';
    if (s === 'critical') return 'bg-red-100 text-red-800 border-red-200';
    if (s === 'high') return 'bg-orange-100 text-orange-800 border-orange-200';
    if (s === 'medium') return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    return 'bg-green-100 text-green-800 border-green-200';
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden mt-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
        
        {/* Left Column: Image Preview */}
        <div className="bg-slate-100 md:col-span-1 p-4 flex flex-col justify-center items-center border-r border-slate-200">
          {previewUrl ? (
            <img 
              src={previewUrl} 
              alt="Civic Issue" 
              className="w-full h-auto object-cover rounded-lg shadow-sm max-h-64 md:max-h-full"
            />
          ) : (
            <div className="w-full h-48 bg-slate-200 rounded-lg animate-pulse"></div>
          )}
          <div className="mt-4 w-full flex flex-wrap gap-2 justify-center">
            {aiData.vision_tags?.map((tag, idx) => (
              <span key={idx} className="px-2 py-1 bg-slate-200 text-slate-600 text-xs rounded-md font-medium uppercase tracking-wider">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Right Column: AI Analysis Data */}
        <div className="p-6 md:col-span-2 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-sm font-semibold text-blue-600 uppercase tracking-wider mb-1">
                  {aiData.category.replace('_', ' ')}
                </p>
                <h3 className="text-2xl font-bold text-slate-800">{aiData.issue_type}</h3>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-bold border ${getSeverityColor(aiData.severity)}`}>
                {aiData.severity || 'Unknown'} Severity
              </span>
            </div>

            <div className="mb-6">
              <h4 className="text-sm font-semibold text-slate-500 mb-2">AI Assessment</h4>
              <p className="text-slate-700 leading-relaxed">
                {aiData.description}
              </p>
            </div>
          </div>

          <div className="bg-slate-50 rounded-lg p-4 border border-slate-100">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-semibold text-slate-600">Gemini Confidence Score</span>
              <span className="text-sm font-bold text-slate-800">
                {(aiData.confidence_score * 100).toFixed(1)}%
              </span>
            </div>
            {/* Confidence Progress Bar */}
            <div className="w-full bg-slate-200 rounded-full h-2.5">
              <div 
                className="bg-blue-600 h-2.5 rounded-full transition-all duration-1000 ease-out" 
                style={{ width: `${aiData.confidence_score * 100}%` }}
              ></div>
            </div>
            
{/* Impact Score */}

<div className="mt-6 bg-white rounded-xl border border-slate-200 p-5 shadow-sm">

  <div className="flex justify-between items-center">

    <h4 className="text-sm font-semibold text-slate-500 uppercase">
      Impact Score
    </h4>

    <span
      className={`px-3 py-1 rounded-full text-xs font-bold text-white
      ${
        impact.color === "red"
          ? "bg-red-500"
          : impact.color === "orange"
          ? "bg-orange-500"
          : impact.color === "yellow"
          ? "bg-yellow-500 text-black"
          : "bg-green-500"
      }`}
    >
      {impact.priority}
    </span>

  </div>

  <div className="mt-3">

    <div className="flex justify-between items-end">

      <h2 className="text-5xl font-extrabold text-slate-800">
        {impact.final_impact_score}
      </h2>

      <span className="text-slate-500 font-medium">
        /100
      </span>

    </div>

    <div className="mt-4 w-full h-3 rounded-full bg-slate-200 overflow-hidden">

      <div
        className={`h-full transition-all duration-1000
        ${
          impact.color === "red"
            ? "bg-red-500"
            : impact.color === "orange"
            ? "bg-orange-500"
            : impact.color === "yellow"
            ? "bg-yellow-500"
            : "bg-green-500"
        }`}
        style={{
          width: `${impact.final_impact_score}%`,
        }}
      />

    </div>

  </div>

  <div className="grid grid-cols-2 gap-4 mt-5">

    <div>

      <p className="text-xs uppercase text-slate-500">
        Priority
      </p>

      <p className="font-bold text-lg">
        {impact.priority}
      </p>

    </div>

    <div>

      <p className="text-xs uppercase text-slate-500">
        Estimated Response
      </p>

      <p className="font-semibold">
        {impact.priority === "Critical"
          ? "Within 24 Hours"
          : impact.priority === "High"
          ? "2–3 Days"
          : impact.priority === "Medium"
          ? "Within 1 Week"
          : "2 Weeks"}
      </p>

    </div>

  </div>

</div>

            <div className="mt-4 pt-4 border-t border-slate-200 flex justify-between items-center">
               <div className="flex items-center text-sm text-slate-500">
                 <svg className="w-4 h-4 mr-1 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                 {aiData.is_verified_civic_issue ? 'Verified Civic Issue' : 'Unverified'}
               </div>

               {/* <ResolutionWorkflow report={data} /> */}
               <button
  onClick={() => {
    document
      .getElementById("digital-twin")
      ?.scrollIntoView({ behavior: "smooth" });
  }}
  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg"
>
  View on Map
</button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}