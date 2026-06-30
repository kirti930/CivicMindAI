import { collection, getDocs, query, limit } from "firebase/firestore";
import { db } from "../../../config/firebase";

const getReports = async () => {
  const snapshot = await getDocs(
    query(collection(db, "reports"), limit(50))
  );

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

export const generateCopilotResponse = async (userPrompt) => {
  try {
    const reports = await getReports();

    if (!reports.length) {
      return "There are currently no civic reports available.";
    }

    const question = userPrompt.toLowerCase();

    // Total Reports
    if (
      question.includes("total") ||
      question.includes("how many reports")
    ) {
      return `There are currently ${reports.length} civic reports in the system.`;
    }

    // Critical Reports
    if (question.includes("critical")) {
      const critical = reports.filter(
        (r) =>
          r.impact_metrics?.priority === "Critical" ||
          r.ai_analysis?.severity === "Critical"
      );

      return `There are currently ${critical.length} critical issues requiring immediate attention.`;
    }

    // High Severity
    if (question.includes("high")) {
      const high = reports.filter(
        (r) => r.ai_analysis?.severity === "High"
      );

      return `There are ${high.length} high severity reports.`;
    }

    // Potholes
    if (question.includes("pothole")) {
      const potholes = reports.filter(
        (r) => r.ai_analysis?.issue_type === "Pothole"
      );

      return `There are ${potholes.length} pothole reports.`;
    }

    // Water
    if (
      question.includes("water") ||
      question.includes("leak")
    ) {
      const water = reports.filter((r) =>
        r.ai_analysis?.issue_type?.toLowerCase().includes("water")
      );

      return `There are ${water.length} water related reports.`;
    }

    // Garbage
    if (question.includes("garbage")) {
      const garbage = reports.filter((r) =>
        r.ai_analysis?.category?.toLowerCase().includes("sanitation")
      );

      return `There are ${garbage.length} garbage/sanitation issues.`;
    }

    // Highest Priority
    if (
      question.includes("repair first") ||
      question.includes("highest priority") ||
      question.includes("priority")
    ) {
      const sorted = [...reports].sort(
        (a, b) =>
          (b.impact_metrics?.final_impact_score || 0) -
          (a.impact_metrics?.final_impact_score || 0)
      );

      const top = sorted[0];

      return `
Highest Priority Issue

Issue : ${top.ai_analysis?.issue_type}

Severity : ${top.ai_analysis?.severity}

Impact Score : ${top.impact_metrics?.final_impact_score}

Status : ${top.workflow_status}

Location : ${top.location?.address}
`;
    }

    // Summary
    if (
      question.includes("summary") ||
      question.includes("summarize")
    ) {
      const critical = reports.filter(
        (r) => r.impact_metrics?.priority === "Critical"
      ).length;

      const potholes = reports.filter(
        (r) => r.ai_analysis?.issue_type === "Pothole"
      ).length;

      const average =
        reports.reduce(
          (sum, r) =>
            sum + (r.impact_metrics?.final_impact_score || 0),
          0
        ) / reports.length;

      return `
Today's Civic Summary

📋 Total Reports : ${reports.length}

🚧 Potholes : ${potholes}

🚨 Critical Issues : ${critical}

📈 Average Impact Score : ${average.toFixed(1)}
`;
    }

    // Categories
    if (question.includes("category")) {
      const categories = {};

      reports.forEach((r) => {
        const cat = r.ai_analysis?.category || "Unknown";
        categories[cat] = (categories[cat] || 0) + 1;
      });

      let response = "Report Categories\n\n";

      Object.keys(categories).forEach((cat) => {
        response += `${cat} : ${categories[cat]}\n`;
      });

      return response;
    }

    return `I can help you with:

• Total reports

• Critical issues

• Potholes

• Water leakage

• Garbage issues

• Highest priority issue

• Summary of reports

Try asking one of those.`;
  } catch (error) {
    console.error(error);
    return "Unable to fetch report data from Firestore.";
  }
};