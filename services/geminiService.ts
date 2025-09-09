import { GoogleGenAI } from "@google/genai";
import type { GeneratedImage } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateImagesFromPrompt(prompt: string): Promise<GeneratedImage[]> {
  try {
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: prompt,
      config: {
        numberOfImages: 4,
        outputMimeType: 'image/jpeg',
        aspectRatio: '1:1',
      },
    });

    if (!response.generatedImages || response.generatedImages.length === 0) {
      throw new Error('No images were generated. The prompt may have been blocked.');
    }

    return response.generatedImages.map((img) => ({
      src: `data:image/jpeg;base64,${img.image.imageBytes}`,
      alt: prompt,
    }));
  } catch (error) {
    console.error('Error generating images:', error);
    if (error instanceof Error) {
        throw new Error(`Gemini API Error: ${error.message}`);
    }
    throw new Error('An unexpected error occurred while communicating with the Gemini API.');
  }
}
