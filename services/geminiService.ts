
import { GoogleGenAI, Type } from "@google/genai";
import { Grade, Worksheet, ExplanationResponse } from "../types";

// Always use process.env.API_KEY for the API key
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateWorksheet = async (grade: Grade, topic: string): Promise<Worksheet> => {
  // Use gemini-3-pro-preview for complex math problem generation
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: `Generate a math worksheet for Grade ${grade} students on the topic: ${topic}. 
               Include exactly 10 problems. Make the questions clear and age-appropriate.
               The worksheet should be fun but educational.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          problems: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                question: { type: Type.STRING },
                answer: { type: Type.STRING }
              },
              required: ["id", "question", "answer"]
            }
          }
        },
        required: ["title", "problems"]
      }
    }
  });

  // response.text is a getter property, not a method
  const data = JSON.parse(response.text || "{}");
  return {
    ...data,
    grade,
    topic,
    generatedAt: new Date().toLocaleDateString()
  };
};

export const explainConcept = async (grade: Grade, concept: string): Promise<ExplanationResponse> => {
  // Use gemini-3-pro-preview for complex math explanations
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: `Explain the math concept of "${concept}" to a Grade ${grade} student. 
               Use very simple language, an encouraging tone, and include one practical example.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          explanation: { type: Type.STRING },
          example: { type: Type.STRING }
        },
        required: ["explanation", "example"]
      }
    }
  });

  // response.text is a getter property
  return JSON.parse(response.text || "{}");
};
