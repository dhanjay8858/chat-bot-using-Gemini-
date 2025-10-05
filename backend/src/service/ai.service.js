import dotenv from "dotenv";
dotenv.config();

import { GoogleGenAI } from "@google/genai";

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

async function generateResponse(chatHistory) {   // chatHistory → conversation history between user and AI model.
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: chatHistory,   // conversation history between user and AI model.
    config: {
      systemInstruction: "give short and very consice answer.",
    },
  });
  return response.text;
}

export { generateResponse };

