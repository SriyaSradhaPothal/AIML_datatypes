import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.REACT_APP_GEMINI_API_KEY;

if (!apiKey) {
  console.warn("REACT_APP_GEMINI_API_KEY is not set in environment variables");
}

const getAI = () => new GoogleGenerativeAI(apiKey || '');

export const askMentor = async (question: string): Promise<string> => {
  try {
    const ai = getAI();
    const model = ai.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(question);
    return result.response.text();
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error connecting to AI Mentor. Please check your API key.";
  }
};

export const generateReportSummary = async (observations: string): Promise<string> => {
  try {
    const ai = getAI();
    const model = ai.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(observations);
    return result.response.text();
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error generating report.";
  }
};