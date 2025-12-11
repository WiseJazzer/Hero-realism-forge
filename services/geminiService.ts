import { GoogleGenAI } from "@google/genai";
import { AspectRatio, ShotType } from "../types";

const getSystemPrompt = (shotType: ShotType, userDescription: string) => {
  return `
    You are an expert concept artist and CGI specialist. 
    Your task is to take a screenshot of a digital miniature figure (like from Hero Forge) and reimagine it as a high-budget, cinematic, photorealistic movie still.
    
    REFERENCE IMAGE: The user has provided a screenshot of the character design. Adhere strictly to the physical features (race, gear, colors, key accessories) shown in the reference.
    
    TARGET OUTPUT:
    - Style: Photorealistic, Cinematic Lighting, 8k, Unreal Engine 5 render style, live-action movie adaptation.
    - Shot Type: ${shotType}
    - Context & Mood: ${userDescription}
    
    INSTRUCTIONS:
    1. Transform the "plastic/3D model" look into realistic skin, metal, cloth, and leather textures.
    2. Apply dramatic cinematic lighting matching the described background/mood.
    3. If the shot type is "Close-up Face", focus intensely on facial details, eyes, and expression.
    4. If the shot type is "Full Body", ensure the character is grounded in the environment.
    5. Ensure the background matches the user's description but keeps the character as the main focus with appropriate depth of field.
    
    Do not output a miniature. Output a realistic person/creature.
  `;
};

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      // Remove data URL prefix (e.g., "data:image/png;base64,")
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const generateCinematicImage = async (
  file: File,
  description: string,
  shotType: ShotType,
  aspectRatio: AspectRatio
): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key not found in environment variables.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const base64Data = await fileToBase64(file);
  
  const prompt = getSystemPrompt(shotType, description);

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: file.type,
              data: base64Data
            }
          },
          {
            text: prompt
          }
        ]
      },
      config: {
        imageConfig: {
          aspectRatio: aspectRatio,
          // count: 1 // Default is 1
        }
      }
    });

    // Extract image from response
    // The response might contain text if it failed to generate an image, or inlineData if successful.
    // We need to iterate parts.
    if (response.candidates && response.candidates.length > 0) {
      const parts = response.candidates[0].content.parts;
      for (const part of parts) {
        if (part.inlineData && part.inlineData.data) {
          return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
        }
      }
    }
    
    // If no image found, check for text (error message or refusal)
    if (response.text) {
       throw new Error(`Model returned text instead of image: ${response.text}`);
    }

    throw new Error("No image data found in response.");

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "Failed to generate image.");
  }
};
