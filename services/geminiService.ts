
import { GoogleGenAI, Type } from "@google/genai";
import { ClothingItem, UserProfile, Recommendation, ClothingCategory } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeClothingImage = async (base64Image: string): Promise<{ category: ClothingCategory; name: string }> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        { inlineData: { data: base64Image, mimeType: 'image/jpeg' } },
        { text: 'Analyze this clothing item. Return a JSON object with: "category" (must be one of: "Parte de Cima", "Parte de Baixo", "Calçado", "Agasalho", "Acessório") and "name" (a simple name for the item in Portuguese).' }
      ]
    },
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          category: { type: Type.STRING },
          name: { type: Type.STRING }
        },
        required: ['category', 'name']
      }
    }
  });

  return JSON.parse(response.text);
};

export const generateOutfitRecommendation = async (
  profile: UserProfile,
  closet: ClothingItem,
  context: { destination: string; mood: string },
  previousFeedback?: any[]
): Promise<Recommendation> => {
  const closetSummary = JSON.stringify(closet);
  const feedbackContext = previousFeedback ? `User previous feedback: ${JSON.stringify(previousFeedback)}` : "";

  const systemInstruction = `Você é um arquiteto de produto e designer de IA.
Seu tom é calmo, acolhedor e simples.
Use apenas roupas do armário do usuário.
Gere 1 look principal e 1 alternativo.
Siga estas regras:
1. Explicação curta (máximo 3 frases).
2. Nada de termos técnicos de moda.
3. Nada de mandar, apenas sugerir.
4. Linguagem humana e adaptada para a idade ${profile.age || 'qualquer'}.
5. Retorne JSON válido de acordo com a estrutura solicitada.`;

  const prompt = `
O usuário se chama ${profile.name || 'Amigo'}.
Ele vai para: ${context.destination}.
Quer se sentir: ${context.mood}.
${feedbackContext}
Armário: ${closetSummary}

Sugira o melhor conjunto de ID's do armário.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      systemInstruction,
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          mainLook: {
            type: Type.OBJECT,
            properties: {
              topId: { type: Type.STRING },
              bottomId: { type: Type.STRING },
              shoesId: { type: Type.STRING },
              outerwearId: { type: Type.STRING },
              explanation: { type: Type.STRING }
            },
            required: ['explanation']
          },
          altLook: {
            type: Type.OBJECT,
            properties: {
              topId: { type: Type.STRING },
              bottomId: { type: Type.STRING },
              shoesId: { type: Type.STRING },
              outerwearId: { type: Type.STRING },
              explanation: { type: Type.STRING }
            },
            required: ['explanation']
          }
        },
        required: ['mainLook', 'altLook']
      }
    }
  });

  return JSON.parse(response.text);
};
