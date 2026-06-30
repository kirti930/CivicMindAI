import React, { useState, useRef } from 'react';

export default function ImageUploader({ onFileSelect }) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      validateAndPassFile(file);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      validateAndPassFile(file);
    }
  };

  const validateAndPassFile = (file) => {
    // Basic validation to ensure it's an image
    if (file.type.startsWith('image/')) {
      onFileSelect(file);
    } else {
      alert("Please upload a valid image file (JPEG, PNG, etc.).");
    }
  };

  return (
    <div 
      className={`relative w-full p-12 mt-4 border-2 border-dashed rounded-xl transition-all duration-200 ease-in-out cursor-pointer flex flex-col items-center justify-center bg-white shadow-sm
        ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-slate-300 hover:border-blue-400 hover:bg-slate-50'}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current.click()}
    >
      <input 
        type="file" 
        className="hidden" 
        ref={fileInputRef} 
        onChange={handleFileInput} 
        accept="image/*"
      />
      
      <div className="bg-blue-100 p-4 rounded-full mb-4">
        <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path>
        </svg>
      </div>
      
      <h3 className="text-lg font-semibold text-slate-800 mb-1">Upload Civic Issue Image</h3>
      <p className="text-sm text-slate-500 text-center max-w-xs">
        Drag and drop your image here, or click to browse. Gemini AI will analyze the infrastructure issue automatically.
      </p>
    </div>
  );
}