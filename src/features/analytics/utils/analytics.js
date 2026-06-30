export const prepareAnalytics = (reports) => {

  const category = {};
  const severity = {};
  const impact = [];

  reports.forEach((r) => {

    const cat = r.ai_analysis?.category || "Other";
    category[cat] = (category[cat] || 0) + 1;

    const sev = r.ai_analysis?.severity || "Unknown";
    severity[sev] = (severity[sev] || 0) + 1;

    impact.push({
      name: r.ai_analysis?.issue_type,
      score: r.impact_metrics?.final_impact_score || 0
    });

  });

  return {
    category,
    severity,
    impact
  };

};