
import { GoogleGenAI, Type, Chat } from "@google/genai";
import type { CustomCake } from "../types";
import { DECORATIONS, FLAVORS, SHAPES, SIZES } from "../constants";

// This function is illustrative. API key handling must be done securely.
const getApiKey = (): string => {
  const key = process.env.API_KEY;
  if (!key) {
    console.error("API_KEY environment variable not set.");
    return "mock_api_key_for_testing"; // Fallback for local dev, should not be in production
  }
  return key;
};

const ai = new GoogleGenAI({ apiKey: getApiKey() });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    flavor: { 
        type: Type.STRING, 
        description: `The flavor of the cake. Must be one of: ${FLAVORS.map(f => f.name).join(', ')}.` 
    },
    size: { 
        type: Type.STRING, 
        description: `The size of the cake. Must be one of: ${SIZES.map(s => s.name).join(', ')}.`
    },
    shape: { 
        type: Type.STRING,
        description: `The shape of the cake. Must be one of: ${SHAPES.map(s => s.name).join(', ')}.`
    },
    decorations: {
      type: Type.ARRAY,
      description: 'A list of suggested decorations for the cake.',
      items: {
        type: Type.STRING,
        description: `A decoration name. Must be one of: ${DECORATIONS.map(d => d.name).join(', ')}.`
      },
    },
  },
  required: ['flavor', 'size', 'shape', 'decorations'],
};


export const generateCakeFromPrompt = async (prompt: string): Promise<Partial<CustomCake> | null> => {
  try {
    const result = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Based on the following description, suggest a cake configuration.
        Description: "${prompt}"`,
        config: {
            responseMimeType: 'application/json',
            responseSchema,
        }
    });

    const text = result.text.trim();
    if (!text) return null;
    
    const suggestion = JSON.parse(text);

    const mappedFlavor = FLAVORS.find(f => f.name === suggestion.flavor);
    const mappedSize = SIZES.find(s => s.name === suggestion.size);
    const mappedShape = SHAPES.find(sh => sh.name === suggestion.shape);
    const mappedDecorations = (suggestion.decorations || [])
      .map((decName: string) => DECORATIONS.find(d => d.name === decName))
      .filter(Boolean);

    return {
      baseName: 'AI Generated Cake',
      flavor: mappedFlavor,
      size: mappedSize,
      shape: mappedShape,
      decorations: mappedDecorations,
    };
  } catch (error) {
    console.error("Error generating cake from prompt:", error);
    return null;
  }
};

// New Chatbot functionality
let chat: Chat | null = null;

function getChatSession(): Chat {
    if (!chat) {
        chat = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: "You are a friendly and helpful assistant for PentaBaker's. You can answer questions about our cakes, ingredients (like allergens), delivery options, store hours, and custom orders. Keep your answers concise and cheerful.",
            },
        });
    }
    return chat;
}

export const sendChatMessage = async (message: string): Promise<string> => {
    try {
        const chatSession = getChatSession();
        const response = await chatSession.sendMessage({ message });
        return response.text;
    } catch (error) {
        console.error("Error sending chat message:", error);
        return "I'm sorry, I'm having trouble connecting right now. Please try again later.";
    }
};