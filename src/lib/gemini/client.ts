import { GoogleGenAI } from '@google/genai';

const apiKey = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY || '';
export const ai = new GoogleGenAI({ apiKey });

const baseConfig = {
  temperature: 0.3,
  maxOutputTokens: 8192,
};

export const flashModel = {
  generateContent: async (contents: any, config?: any) => {
    return ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents,
      config: { ...baseConfig, ...config },
    });
  }
};

export const proModel = {
  generateContent: async (contents: any, config?: any) => {
    return ai.models.generateContent({
      model: 'gemini-3.1-pro-preview',
      contents,
      config: { ...baseConfig, ...config },
    });
  }
};
