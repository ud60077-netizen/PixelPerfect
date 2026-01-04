import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateEditedImage = async (
  base64Image: string,
  prompt: string,
  aspectRatio: string = '1:1'
): Promise<string | null> => {
  if (!apiKey) {
    throw new Error("API Key is missing");
  }

  // Strip prefix if present
  const base64Data = base64Image.replace(/^data:image\/\w+;base64,/, "");

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data,
              mimeType: 'image/jpeg', // Generic safe mime type, or pass actual
            },
          },
          {
            text: prompt,
          },
        ],
      },
      // Note: Config for image generation on 2.5-flash-image handles prompt + image as input
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    
    return null;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};

export const suggestOptimizations = async (base64Image: string): Promise<string> => {
    if (!apiKey) return "API Key missing.";
    
    const base64Data = base64Image.replace(/^data:image\/\w+;base64,/, "");

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: {
                parts: [
                    { inlineData: { data: base64Data, mimeType: 'image/jpeg' } },
                    { text: "Analyze this image and suggest 3 optimal aspect ratios or crops for social media usage (Instagram, LinkedIn, Twitter). Output in plain text, bullet points." }
                ]
            }
        });
        return response.text || "No suggestions available.";
    } catch (e) {
        console.error(e);
        return "Failed to analyze image.";
    }
}