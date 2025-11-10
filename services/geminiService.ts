
import { GoogleGenAI, Type } from "@google/genai";
import { Initiative } from "../types";

const playbookSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      initiative: { type: Type.STRING, description: "High-level name of the strategic initiative." },
      objective: { type: Type.STRING, description: "A measurable objective for the initiative." },
      "30_day": {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            task: { type: Type.STRING },
            owner: { type: Type.STRING, description: "The role responsible, e.g., 'product_manager'." },
            est_days: { type: Type.NUMBER },
          },
          required: ["task", "owner", "est_days"],
        },
      },
      "60_day": {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            task: { type: Type.STRING },
            owner: { type: Type.STRING },
            est_days: { type: Type.NUMBER },
          },
          required: ["task", "owner", "est_days"],
        },
      },
      "90_day": {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            task: { type: Type.STRING },
            owner: { type: Type.STRING },
            est_days: { type: Type.NUMBER },
          },
          required: ["task", "owner", "est_days"],
        },
      },
      kpis: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "Key Performance Indicators to measure success.",
      },
      resource_ask: {
        type: Type.OBJECT,
        properties: {
          engineering_days: { type: Type.NUMBER },
          budget: { type: Type.NUMBER },
          hiring: { type: Type.STRING, description: "Hiring needs, e.g., '1 data analyst'." },
        },
        required: ["engineering_days", "budget", "hiring"],
      },
      confidence: {
        type: Type.NUMBER,
        description: "Confidence score (0-100) for the initiative's success.",
      },
      rationale: {
        type: Type.STRING,
        description: "A brief justification for why this initiative is important.",
      },
    },
    required: ["initiative", "objective", "30_day", "60_day", "90_day", "kpis", "resource_ask", "confidence", "rationale"],
  },
};


export async function generatePlaybook(businessSignals: string): Promise<string> {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const systemInstruction = `You are a world-class strategic AI advisor for a SaaS founder. Your role is to analyze company data and generate a prioritized 30/60/90 day playbook.
  
  Based on the user's input containing a mix of metrics (revenue, churn), user feedback, and market signals, you will:
  1. Diagnose the company's health, identifying key strengths, risks, and opportunities.
  2. Synthesize this diagnosis into a set of 2-3 high-impact, actionable initiatives.
  3. For each initiative, create a detailed 30/60/90 day plan with tasks, owners, KPIs, resource asks, and a confidence score.
  
  Your output MUST be a valid JSON array conforming to the provided schema. Do not add any commentary or text outside of the JSON structure.
  `;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: businessSignals,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: playbookSchema,
        temperature: 0.2, // Lower temperature for more deterministic, strategic output
      },
    });

    const text = response.text.trim();
    if (!text) {
        throw new Error("Received an empty response from the API.");
    }
    return text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to communicate with the AI model.");
  }
}
