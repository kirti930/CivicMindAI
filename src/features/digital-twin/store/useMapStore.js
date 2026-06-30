import { create } from 'zustand';
import { collection, query, onSnapshot, where } from 'firebase/firestore';
import { db } from '../../../config/firebase'; // Adjust path as needed

export const useMapStore = create((set, get) => ({
  reports: [],
  isLoading: true,
  error: null,
  
  // Filter State
  filters: {
    category: 'all',
    severity: 'all',
    status: 'all',
  },
  
  // Selection State
  selectedReport: null,
  setSelectedReport: (report) => set({ selectedReport: report }),

  setFilter: (key, value) => {
    set((state) => ({
      filters: { ...state.filters, [key]: value },
      selectedReport: null // Clear selection on filter change
    }));
  },

  // Real-time Firestore Listener
  subscribeToReports: () => {
    set({ isLoading: true });
    
    // Base query: Only show valid, non-duplicate reports on the map
    const q = query(
      collection(db, 'reports'),
      where('ai_analysis.is_verified_civic_issue', '==', true),
      where('duplicate_status.is_duplicate', '==', false)
    );

    const unsubscribe = onSnapshot(q, 
      (snapshot) => {
        const fetchedReports = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        set({ reports: fetchedReports, isLoading: false, error: null });
      },
      (error) => {
        console.error("Map Subscription Error:", error);
        set({ error: error.message, isLoading: false });
      }
    );

    // Return unsubscribe function for cleanup in useEffect
    return unsubscribe;
  },

  // Derived state for filtered reports
  getFilteredReports: () => {
    const { reports, filters } = get();
    return reports.filter(report => {
      const matchCategory = filters.category === 'all' || report.ai_analysis?.category === filters.category;
      const matchSeverity = filters.severity === 'all' || report.ai_analysis?.severity?.toLowerCase() === filters.severity;
      const matchStatus = filters.status === 'all' || report.workflow_status === filters.status;
      return matchCategory && matchSeverity && matchStatus;
    });
  }
}));