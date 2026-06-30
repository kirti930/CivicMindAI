import { ai } from "../config/gemini";

function TestGemini() {
  const testGemini = async () => {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: "Say Hello CivicMind AI",
      });

      alert(response.text);
    } catch (error) {
      console.error(error);
      alert("Gemini connection failed");
    }
  };

  return (
    <button onClick={testGemini}>
      Test Gemini
    </button>
  );
}

export default TestGemini;