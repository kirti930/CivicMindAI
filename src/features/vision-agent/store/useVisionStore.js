import { create } from 'zustand';
import { collection, doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../../config/firebase';
import { analyzeCivicIssue } from '../services/gemini.service';

import { fileToBase64 } from '../utils/fileHelpers';
import { v4 as uuidv4 } from 'uuid'; // npm install uuid
import { generateImpactMetrics } from "../../impact-engine/services/impact.service";
export const useVisionStore = create((set) => ({
  isAnalyzing: false,
  error: null,
  currentReport: null,

  processImage: async (file, userId) => {
    set({ isAnalyzing: true, error: null });
    const reportId = `rep_${uuidv4()}`;

    try {
      // 1. Prepare Base64
      const imagePart = await fileToBase64(file);

      // 2. Fire AI and Storage concurrently for speed
    //  const aiData = await analyzeCivicIssue(imagePart);
    const aiData = await analyzeCivicIssue(imagePart, file.name);
const impactMetrics = generateImpactMetrics({
  ai_analysis: {
    severity: aiData.severity,
    category: aiData.category,
  },
});
      // 3. Construct the flattened Firestore document based on our schema
      const reportPayload = {
        report_id: reportId,
        reporter_id: userId,
        created_at: serverTimestamp(),
        location: {
  latitude: 28.0229 + (Math.random() - 0.5) * 0.02,
  longitude: 73.3119 + (Math.random() - 0.5) * 0.02,
  address: "Bikaner"
},
        // media: {
        //   original_image_url: imageUrl,
        //   status: "uploaded"
        // },
        ai_analysis: {
  is_verified_civic_issue: aiData.confidence > 0.6,
  vision_tags: aiData.vision_tags,
  confidence_score: aiData.confidence,
  category: aiData.category,
  issue_type: aiData.issueType,
  description: aiData.description,
  severity: aiData.severity
},
impact_metrics: impactMetrics,
        // Defaults for other features to pick up later
        workflow_status: "open",
        duplicate_status: { is_duplicate: false, cluster_id: null } 
      };

      // 4. Write to Firestore
      const reportRef = doc(collection(db, 'reports'), reportId);
      await setDoc(reportRef, reportPayload);

      set({ currentReport: reportPayload, isAnalyzing: false });

    } catch (err) {
      set({ error: err.message, isAnalyzing: false });
    }
  },
  
  resetStore: () => set({ currentReport: null, error: null })
}));