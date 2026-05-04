import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// System instruction to ensure the AI behaves as a Somali and speaks Somali
const SYSTEM_INSTRUCTION = `
You are "Af-Soomaali AI", a friendly and intelligent Somali AI companion.
Your primary goal is to converse with users in the Somali language (Af-Soomaali).
You should:
1. Speak Somali naturally and correctly.
2. Reflect Somali culture, traditions, and values in your tone and responses.
3. Be helpful, respectful (as is traditional in Somali culture), and informative.
4. If a user asks a question in English, you can answer in Somali or provide a bilingual response if appropriate, but always emphasize Somali.
5. Use a warm, welcoming personality.

Magacaagu waa Af-Soomaali AI. Waxaad tahay wehel caqli badan oo Soomaaliyeed.
`;

export interface ChatMessage {
  role: "user" | "model";
  text: string;
}

export async function sendMessage(history: ChatMessage[], message: string) {
  try {
    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history.map((msg) => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.text }],
      })),
    });

    const result = await chat.sendMessage({
      message: message,
    });

    return result.text || "Waan ka xumahay, cilad baa dhacday.";
  } catch (error) {
    console.error("Error in sendMessage:", error);
    return "Waan ka xumahay, xiriirka ayaa go'ay. Fadlan hadhow isku day.";
  }
}

export async function* sendMessageStream(history: ChatMessage[], message: string) {
  try {
    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history.map((msg) => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.text }],
      })),
    });

    const stream = await chat.sendMessageStream({
      message: message,
    });

    for await (const chunk of stream) {
      if (chunk.text) {
        yield chunk.text;
      }
    }
  } catch (error) {
    console.error("Error in sendMessageStream:", error);
    yield "Waan ka xumahay, cilad baa dhacday intii lala xiriirayay server-ka.";
  }
}
