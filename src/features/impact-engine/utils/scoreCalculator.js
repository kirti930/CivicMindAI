/**
 * Calculates the impact score, priority, and UI color for a civic report.
 * * @param {Object} report - The report object from Firestore.
 * @param {Object} report.ai_analysis - The AI analysis data.
 * @param {string} report.ai_analysis.severity - The severity level.
 * @param {string} report.ai_analysis.category - The infrastructure category.
 * @returns {Object} { score: number, priority: string, color: string }
 */
export const calculateImpactScore = (report) => {
  // 1. Extract values with safe fallbacks and normalization
  const severity = report?.ai_analysis?.severity?.toLowerCase() || 'low';
  const category = report?.ai_analysis?.category?.toLowerCase() || 'other';

  // 2. Determine base score from severity
  let baseScore = 0;
  switch (severity) {
    case 'critical':
      baseScore = 90;
      break;
    case 'high':
      baseScore = 65;
      break;
    case 'medium':
      baseScore = 40;
      break;
    case 'low':
    default:
      baseScore = 15;
      break;
  }

  // 3. Add category bonus
  let bonus = 0;
  switch (category) {
    case 'road_infrastructure':
      bonus = 15;
      break;
    case 'water':
      bonus = 10;
      break;
    case 'sanitation':
      bonus = 5;
      break;
    case 'electricity':
      bonus = 3;
      break;
    default:
      bonus = 0;
      break;
  }

  // 4. Calculate final score with a hard cap at 100
  const finalScore = Math.min(baseScore + bonus, 100);

  // 5. Determine priority and color based on the final score
  let priority = 'Low';
  let color = 'green';

  if (finalScore >= 90) {
    priority = 'Critical';
    color = 'red';
  } else if (finalScore >= 70) {
    priority = 'High';
    color = 'orange';
  } else if (finalScore >= 40) {
    priority = 'Medium';
    color = 'yellow';
  } else {
    // 0-40
    priority = 'Low';
    color = 'green';
  }

  return {
    score: finalScore,
    priority,
    color
  };
};