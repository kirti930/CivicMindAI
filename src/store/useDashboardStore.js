import { create } from "zustand";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../config/firebase";

export const useDashboardStore = create((set) => ({
  reports: [],

  subscribe: () => {
    return onSnapshot(collection(db, "reports"), (snapshot) => {
      const reports = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      set({ reports });
    });
  },
}));