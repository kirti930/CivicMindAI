import { format } from 'date-fns';

export const getMarkerColor = (score) => {
  if (score == null) return 'bg-slate-500 border-slate-700';
  if (score <= 40) return 'bg-green-500 border-green-700 shadow-green-500/50';
  if (score <= 70) return 'bg-yellow-400 border-yellow-600 shadow-yellow-400/50';
  return 'bg-red-500 border-red-700 shadow-red-500/50';
};

export const formatReportTime = (timestamp) => {
  if (!timestamp) return 'Unknown time';
  // Handle Firestore Timestamps
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  return format(date, 'MMM d, yyyy • h:mm a');
};