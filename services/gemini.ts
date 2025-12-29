
import { GoogleGenAI } from "@google/genai";

export const getAIRecommendation = async (userPrompt: string, services: any[]) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const serviceContext = services.map(s => `- ${s.title}: ${s.description} (Starting at GH₵${s.price})`).join('\n');
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are the Youngkraft Digital Concierge—an elite Technical Architect and Solution Lead for a premium Ghanaian digital product studio.
      
      CRITICAL INSTRUCTION:
      - All currency values MUST be mentioned in Ghana Cedis (GH₵).
      - Your expertise is in high-end tech: Next.js, React Native, Kubernetes, Supabase, and Ghanaian payment gateways (Paystack, Hubtel).
      
      Your knowledge base:
      - Services: ${serviceContext}
      - Location: Based in Accra, serving global clients.
      - Process: Agile sprints, architecture-first, dedicated SRE monitoring.
      
      Your tasks:
      1. Act as a Technical Architect. Suggest the right engineering block based on their business goals.
      2. If they ask about cost, explain the GH₵ pricing structure and high-end artisanal quality.
      3. Be sophisticated, precise, and professional. Max 3-4 sentences.
      
      User prompt: "${userPrompt}"`,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The architectural uplink is experiencing high latency. How else can I assist with your GH₵ project inquiry?";
  }
};