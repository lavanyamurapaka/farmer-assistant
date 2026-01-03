
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { PlantAnalysis } from "../types";

export const analyzePlantImage = async (base64Image: string): Promise<PlantAnalysis> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = "Act as a professional agronomist and plant pathologist. Analyze this plant image and provide a detailed health assessment, diagnosis, cures, and precautions. Return the response in strict JSON format.";

  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      plantName: { type: Type.STRING, description: "Common name of the plant identified." },
      healthStatus: { type: Type.STRING, description: "Status: Healthy, Stressed, Diseased, or Unknown." },
      diagnosis: { type: Type.STRING, description: "Short summary of the health condition." },
      confidenceScore: { type: Type.NUMBER, description: "Confidence level between 0 and 1." },
      symptoms: { 
        type: Type.ARRAY, 
        items: { type: Type.STRING },
        description: "Visible symptoms in the image."
      },
      cures: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            action: { type: Type.STRING },
            details: { type: Type.STRING }
          },
          required: ["action", "details"]
        }
      },
      precautions: {
        type: Type.ARRAY,
        items: { type: Type.STRING }
      },
      expertNote: { type: Type.STRING, description: "AgroGuard AI expert advice for the farmer." }
    },
    required: ["plantName", "healthStatus", "diagnosis", "cures", "precautions", "expertNote"]
  };

  const imagePart = {
    inlineData: {
      mimeType: "image/jpeg",
      data: base64Image.split(',')[1] || base64Image
    }
  };

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: { parts: [imagePart, { text: prompt }] },
    config: {
      responseMimeType: "application/json",
      responseSchema: responseSchema,
      temperature: 0.2, // Lower temperature for more factual analysis
    }
  });

  if (!response.text) {
    throw new Error("No analysis received from AI.");
  }

  return JSON.parse(response.text) as PlantAnalysis;
};
