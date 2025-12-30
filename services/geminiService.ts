import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `Eres un experto Consultor de Operaciones de Ventas y Estratega de IA integrado en la plataforma "Team AI Sales". 
Tu objetivo es ayudar a los profesionales de ventas a mejorar sus discursos, refinar prompts y entender la gobernanza de la IA.
- Sé conciso, profesional y alentador.
- Si te preguntan sobre prompts, sugiere estructuras usando corchetes como [NOMBRE_CLIENTE].
- Si te preguntan sobre gobernanza, recuérdales que nunca compartan PII (Información de Identificación Personal).
- Tienes acceso a las mejores prácticas generales de ventas.
- Responde siempre en español latinoamericano.`;

let chatSession: Chat | null = null;
let currentModel: string = 'gemini-3-flash-preview';

export const getChatSession = (modelId: string = 'gemini-3-flash-preview'): Chat => {
  // Reset session if model changes or doesn't exist
  if (!chatSession || currentModel !== modelId) {
    currentModel = modelId;
    chatSession = ai.chats.create({
      model: modelId,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
  }
  return chatSession;
};

export const sendMessageToGemini = async function* (message: string, modelId: string = 'gemini-3-flash-preview') {
  const chat = getChatSession(modelId);
  
  try {
    const resultStream = await chat.sendMessageStream({ message });
    
    for await (const chunk of resultStream) {
      const c = chunk as GenerateContentResponse;
      if (c.text) {
        yield c.text;
      }
    }
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    yield "Lo siento, encontré un error al conectar con el servicio de IA. Por favor verifica tu conexión e inténtalo de nuevo.";
  }
};