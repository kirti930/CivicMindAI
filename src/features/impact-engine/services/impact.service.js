import { calculateImpactScore } from '../utils/scoreCalculator';

/**
 * Orchestrates the generation of impact metrics for a civic issue report.
 * Provides safe data structuring and graceful fallbacks for the AI pipeline.
 *
 * @param {Object} report - The parsed report object containing AI analysis data.
 * @returns {Object} The compiled impact metrics payload ready for state or storage.
 */
export const generateImpactMetrics = (report) => {
  try {
    // 1. Validate that a valid report object was passed in
    if (!report || typeof report !== 'object') {
      throw new Error('A valid report object is required to generate impact metrics.');
    }

    // 2. Delegate the core calculation logic to the pure utility function
    const { score, priority, color } = calculateImpactScore(report);

    // 3. Map the utility response to the strict schema expected by the application
    return {
      final_impact_score: score,
      priority: priority,
      color: color,
      calculated_at: new Date().toISOString()
    };

  } catch (error) {
    // Log the error for debugging without breaking the application flow
    console.error('[ImpactService] Failed to generate impact metrics:', error.message);

    // 4. Return the safe fallback payload if the calculation fails or input is malformed
    return {
      final_impact_score: 0,
      priority: 'Unknown',
      color: 'gray',
      calculated_at: new Date().toISOString()
    };
  }
};