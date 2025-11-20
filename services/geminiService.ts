import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { GraphNode } from '../types';

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API Key not found in environment");
    throw new Error("API Key missing");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateNodeInsights = async (node: GraphNode): Promise<string> => {
  try {
    const ai = getAiClient();
    const modelId = 'gemini-2.5-flash';

    const prompt = `
      Provide a concise but insightful analysis (max 200 words) of the concept/site "${node.label}" 
      specifically within the context of David Graeber and David Wengrow's book "The Dawn of Everything".
      
      Focus on:
      1. How this challenges conventional historical narratives.
      2. Its specific relation to the themes of freedom, inequality, or the state.
      
      Do not give a generic Wikipedia definition. Stick strictly to the book's arguments.
      Format with markdown.
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        systemInstruction: "You are an expert anthropologist assisting a researcher visualizing 'The Dawn of Everything'.",
        temperature: 0.7,
      }
    });

    return response.text || "No insights generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Unable to retrieve insights at this moment. Please check your API key or internet connection.";
  }
};

export const chatWithBook = async (history: {role: string, text: string}[], message: string): Promise<string> => {
  try {
    const ai = getAiClient();
    const modelId = 'gemini-2.5-flash';
    
    // Convert history to Gemini format if needed, but for single turn or simple context we can construct a prompt.
    // Using Chat interface is better for history.
    
    const chat = ai.chats.create({
      model: modelId,
      config: {
        systemInstruction: `
          You are an AI research assistant for the book "The Dawn of Everything" by Graeber and Wengrow.
          Your goal is to explain the book's radical re-interpretation of human history.
          
          Core Tenets to uphold:
          - Agriculture did not inevitably lead to hierarchy.
          - "The State" is not a single package but a combination of three principles (sovereignty, bureaucracy, politics).
          - Humans have always been self-conscious political actors.
          
          When answering:
          - Cite specific examples from the book (e.g., seasonality in the last Ice Age, the Indigenous Critique).
          - Be concise, academic but accessible.
          - If the user asks something unrelated to the book, politely steer them back to themes of history, anthropology, or the book itself.
        `,
      },
      history: history.map(h => ({
        role: h.role === 'model' ? 'model' : 'user',
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message });
    return result.text || "I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "Error communicating with the research assistant.";
  }
}
