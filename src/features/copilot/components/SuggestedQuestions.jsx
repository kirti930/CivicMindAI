import React from 'react';
import { useCopilotStore } from '../store/useCopilotStore';

const SUGGESTIONS = [
  "Which issue should be repaired first?",
  "How many critical issues exist?",
  "Summarize today's reports.",
  "Which category has the highest number of complaints?",
  "Show high severity issues."
];

export default function SuggestedQuestions() {
  const { sendMessage } = useCopilotStore();

  return (
    <div className="flex flex-wrap gap-2 mb-4 px-1">
      {SUGGESTIONS.map((q, idx) => (
        <button
          key={idx}
          onClick={() => sendMessage(q)}
          className="text-xs px-3 py-2 bg-blue-50/50 hover:bg-blue-100 text-blue-700 border border-blue-200 rounded-full transition-colors text-left"
        >
          {q}
        </button>
      ))}
    </div>
  );
}