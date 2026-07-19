import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini AI
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = API_KEY ? new GoogleGenerativeAI(API_KEY) : null;

/**
 * Handles communication with Gemini API, or falls back to a mock for demonstration
 * if no API key is provided.
 */
export async function getStadiumAssistantResponse(prompt) {
  if (genAI) {
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const systemPrompt = `You are an AI Concierge for the FIFA World Cup 2026 at Stadium Connect. 
      Help fans with navigation, crowd management, accessibility, transportation, and multilingual assistance. 
      Keep responses concise, friendly, and helpful. Current stadium context: Gate A has a 10 min wait, 
      Gate C is crowded (25 min wait). Suggest alternatives if asked.`;
      
      const result = await model.generateContent([systemPrompt, prompt]);
      return result.response.text();
    } catch (error) {
      console.error("Gemini API Error:", error);
      return getMockResponse(prompt);
    }
  } else {
    // Mock response for local development without API key
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(getMockResponse(prompt));
      }, 1000); // Simulate network latency
    });
  }
}

function getMockResponse(prompt) {
  const lowerPrompt = prompt.toLowerCase();
  if (lowerPrompt.includes("gate") || lowerPrompt.includes("crowd") || lowerPrompt.includes("wait")) {
    return "Currently, Gate C is quite crowded with an estimated wait time of 25 minutes. I recommend heading to Gate A, which is much clearer with only a 10-minute wait. Would you like walking directions?";
  }
  if (lowerPrompt.includes("spanish") || lowerPrompt.includes("español") || lowerPrompt.includes("hola")) {
    return "¡Hola! Bienvenido al estadio de la Copa Mundial de la FIFA 2026. ¿En qué puedo ayudarte hoy? (Hello! Welcome to the FIFA World Cup 2026 stadium. How can I help you today?)";
  }
  if (lowerPrompt.includes("food") || lowerPrompt.includes("eat") || lowerPrompt.includes("hungry")) {
    return "There are several dining options nearby! The 'Goal Post Grill' is located near Section 112 (5 minutes away), and a vegan-friendly stand is near Section 120. Would you like me to highlight them on your map?";
  }
  if (lowerPrompt.includes("wheelchair") || lowerPrompt.includes("accessible") || lowerPrompt.includes("ramp")) {
    return "Accessible seating and elevators are located at Gates B and D. If you need mobility assistance or a wheelchair escort, our volunteer team is on standby at the Main Concourse Information Desk. Can I request assistance for you?";
  }
  if (lowerPrompt.includes("train") || lowerPrompt.includes("transport") || lowerPrompt.includes("subway") || lowerPrompt.includes("metro")) {
    return "The nearest metro station is 'Stadium Central' on the Blue Line. Trains are currently running every 5 minutes to accommodate the post-match crowd. We encourage taking public transit to support our sustainability goals!";
  }
  return "I'm your FIFA 2026 AI Assistant! I can help you with stadium navigation, finding food, accessibility services, transportation options, and I speak multiple languages. How can I enhance your matchday experience?";
}
