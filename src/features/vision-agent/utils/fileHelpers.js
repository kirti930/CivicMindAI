export const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      // Split to remove the "data:image/jpeg;base64," prefix for Gemini
      const base64Data = reader.result.split(',')[1]; 
      resolve({
        inlineData: {
          data: base64Data,
          mimeType: file.type
        }
      });
    };
    reader.onerror = (error) => reject(error);
  });
};