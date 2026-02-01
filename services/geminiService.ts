
import { GoogleGenAI, Type } from "@google/genai";
import { VerificationResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export async function verifyArticle(text: string): Promise<VerificationResult> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze the following news text for veracity and potential misinformation. 
      Return a JSON response evaluating its truth score (0-100), a short verdict, detailed reasoning, 
      and mock reputable sources that would likely cover this.
      
      TEXT: ${text}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER },
            verdict: { type: Type.STRING },
            reasoning: { type: Type.STRING },
            sources: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  link: { type: Type.STRING },
                  status: { type: Type.STRING, enum: ['confirm', 'deny'] }
                }
              }
            }
          }
        }
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Error:", error);
    return {
      score: 50,
      verdict: "Unknown",
      reasoning: "Analysis failed due to network error.",
      sources: []
    };
  }
}
