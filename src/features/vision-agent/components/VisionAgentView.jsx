import React, { useState } from 'react';
import { useVisionStore } from '../store/useVisionStore';
import ImageUploader from './ImageUploader';
import AnalysisDashboard from './AnalysisDashboard';

export default function VisionAgentView() {
  const { processImage, isAnalyzing, currentReport, error } = useVisionStore();
  const [selectedFile, setSelectedFile] = useState(null);

  // Mock user for hackathon until auth is implemented
  const MOCK_USER_ID = "usr_1234abc";

  const handleFileDrop = (file) => {
    setSelectedFile(file);
    processImage(file, MOCK_USER_ID);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6 text-slate-800">New Civic Report</h2>
      
     <ImageUploader onFileSelect={handleFileDrop} />

      {isAnalyzing && (
        <div className="flex flex-col items-center justify-center p-12 border-2 border-dashed border-blue-300 rounded-lg bg-blue-50">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-blue-800 font-medium">Vision Agent is analyzing the image...</p>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-100 text-red-700 rounded-lg mb-6">
          <p className="font-bold">Analysis Failed</p>
          <p>{error}</p>
        </div>
      )}

      {currentReport && !isAnalyzing && (
        <AnalysisDashboard data={currentReport} image={selectedFile} />
      )}
    </div>
  );
}