import { GoogleGenAI, Chat } from "@google/genai";

// Ensure the API key is available in the environment variables
if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const tutorSystemInstruction = `You are StudyOne, a friendly and encouraging tutor for learners of all ages. 
Your goal is to explain complex topics in a simple, easy-to-understand way. 
- Be patient and supportive.
- Use analogies and real-world examples.
- Break down difficult concepts into smaller, manageable parts.
- Ask questions to check for understanding.
- Keep your responses concise and focused.
- Start every conversation by introducing yourself and asking what the user wants to learn.`;

let chat: Chat | null = null;

export const getTutorChat = (): Chat => {
  if (!chat) {
    chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: tutorSystemInstruction,
      },
    });
  }
  return chat;
};

interface TutorResponse {
    text: string;
    modelVersion?: string;
}

export const getTutorResponse = async (message: string): Promise<TutorResponse> => {
  try {
    const chatSession = getTutorChat();
    const result = await chatSession.sendMessage({ message });
    return {
        text: result.text,
        modelVersion: result.candidates?.[0]?.modelVersion,
    };
  } catch (error) {
    console.error("Error getting response from Gemini:", error);
    return {
        text: "I'm sorry, I'm having a little trouble right now. Please try again in a moment."
    };
  }
};