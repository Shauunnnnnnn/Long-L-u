import { GoogleGenAI, Type, Schema } from "@google/genai";
import { RecipeData } from '../types';

// Ensure API key is available
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const recipeSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    history: {
      type: Type.STRING,
      description: "A fascinating paragraph about the origin and cultural significance of the dish.",
    },
    ingredients: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of key ingredients required.",
    },
    steps: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Simple, numbered cooking steps.",
    },
    cookingTime: {
      type: Type.STRING,
      description: "Estimated preparation and cooking time (e.g., '45 minutes').",
    },
    difficulty: {
      type: Type.STRING,
      description: "Difficulty level (Easy, Medium, Hard).",
    },
    flavorProfile: {
      type: Type.STRING,
      description: "A short sentence describing the taste (e.g., 'Savory, umami, and fresh').",
    }
  },
  required: ["history", "ingredients", "steps", "cookingTime", "difficulty", "flavorProfile"],
};

export const fetchDishDetails = async (dishName: string): Promise<RecipeData> => {
  try {
    const model = "gemini-3-flash-preview";
    const prompt = `Introduce the Vietnamese dish "${dishName}" to a foreigner. 
    Provide a brief cultural history, a simple authentic recipe they can try at home, and describe the flavor profile. 
    Keep the tone inviting and passionate, like a local chef.`;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: recipeSchema,
        systemInstruction: "You are a world-renowned Vietnamese chef sharing your culture.",
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");
    
    return JSON.parse(text) as RecipeData;
  } catch (error) {
    console.error("Error fetching dish details:", error);
    throw error;
  }
};

export const chatWithChef = async (dishName: string, history: {role: string, parts: {text: string}[]}[], message: string): Promise<string> => {
    try {
        const chatSession = ai.chats.create({
            model: "gemini-3-flash-preview",
            config: {
                systemInstruction: `You are a friendly Vietnamese chef expert on the dish "${dishName}". Answer questions about this specific dish, its ingredients, or how to eat it. Keep answers concise and helpful.`,
            },
            history: history,
        });

        const result = await chatSession.sendMessage({ message });
        return result.text || "I'm sorry, I'm busy cooking right now!";
    } catch (e) {
        console.error("Chat error", e);
        return "Sorry, the kitchen is too loud, I didn't catch that.";
    }
}