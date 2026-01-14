import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION, MODEL_NAME } from "../constants";

export const analyzeImage = async (base64Image: string): Promise<string> => {
  try {
    if (!process.env.API_KEY) {
      throw new Error("API Key is missing.");
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    // Clean base64 string if it contains metadata header
    const cleanBase64 = base64Image.split(',')[1] || base64Image;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7, // Creativity balance
      },
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg', // Assuming jpeg for simplicity, API is tolerant
              data: cleanBase64,
            },
          },
          {
            text: "请分析这张照片，并按照【完整报告输出结构】输出详细的Markdown报告。如果照片不清晰或不是人像，请礼貌提示。",
          },
        ],
      },
    });

    if (response.text) {
      return response.text;
    } else {
      throw new Error("No response text generated.");
    }

  } catch (error) {
    console.error("Gemini Analysis Failed:", error);
    throw error;
  }
};
