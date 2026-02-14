
import { GoogleGenAI, Type } from "@google/genai";
import { AISuggestion } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAppSuggestions = async (content: string, type: 'url' | 'html'): Promise<AISuggestion> => {
  const prompt = type === 'url' 
    ? `Analyze this website URL and suggest PWA metadata: ${content}`
    : `Analyze this HTML code and suggest PWA metadata: ${content.substring(0, 5000)}`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      systemInstruction: "You are a senior UX/UI engineer. Given a URL or HTML snippet, suggest an app name, a 1-sentence description, a professional HEX theme color, and a brief icon concept (e.g., 'A stylized blue wave'). Return only JSON.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          description: { type: Type.STRING },
          themeColor: { type: Type.STRING },
          iconConcept: { type: Type.STRING }
        },
        required: ["name", "description", "themeColor", "iconConcept"]
      }
    }
  });

  return JSON.parse(response.text || "{}") as AISuggestion;
};
