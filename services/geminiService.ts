import { GoogleGenAI, Type } from '@google/genai';
import type { KpiData, HealthScoreData } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        overallScore: { type: Type.NUMBER, description: "The composite health score from 0 to 100." },
        trend: { type: Type.STRING, enum: ["improving", "declining", "stable"], description: "The overall health trend." },
        analysis: { type: Type.STRING, description: "A brief, one-paragraph analysis of the product health." },
        breakdown: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    name: { type: Type.STRING, description: "Name of the KPI." },
                    score: { type: Type.NUMBER, description: "The KPI's weighted contribution to the overall score." },
                    individualScore: { type: Type.NUMBER, description: "The health score for this individual KPI on a scale of 0-100, before weighting." },
                    weight: { type: Type.NUMBER, description: "The weight of this KPI in the overall score (0-1)." },
                    value: { type: Type.NUMBER, description: "The original value of the KPI provided by the user." },
                },
                required: ["name", "score", "individualScore", "weight", "value"],
            }
        }
    },
    required: ["overallScore", "trend", "analysis", "breakdown"],
};

export async function calculateHealthScore(kpiData: KpiData): Promise<HealthScoreData> {
  const model = 'gemini-2.5-flash';

  const systemInstruction = `You are a senior product analyst AI. Your task is to calculate a composite 'Product Health Score' from 0 to 100 based on several Key Performance Indicators (KPIs).
  - High adoption, retention, engagement, revenue, and NPS are good.
  - Low bug counts are good. A high bug count is very bad.
  - NPS can range from -100 to 100.
  - Revenue is in USD per month. Consider both the absolute value and its implication for a typical SaaS product.
  - Provide a trend analysis ('improving', 'declining', 'stable') and a breakdown of how each KPI contributes to the overall score.
  - For each KPI in the breakdown, also provide an 'individualScore' from 0-100 representing that KPI's health in isolation, before applying any weighting.
  - Ensure the sum of all 'score' values in the breakdown equals the 'overallScore'.
  - Respond ONLY with a valid JSON object matching the provided schema.`;

  const prompt = `Calculate the Product Health Score based on the following metrics:
  - Adoption Rate: ${kpiData.adoption}%
  - Retention Rate: ${kpiData.retention}%
  - Engagement Rate (DAU/MAU): ${kpiData.engagement}%
  - Monthly Revenue: $${kpiData.revenue}
  - Open Critical Bugs: ${kpiData.bugCount}
  - Net Promoter Score (NPS): ${kpiData.nps}`;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.2,
      },
    });

    const jsonText = response.text.trim();
    const data = JSON.parse(jsonText) as HealthScoreData;

    // Validate the response structure
    if (typeof data.overallScore !== 'number' || !Array.isArray(data.breakdown)) {
        throw new Error("Invalid JSON structure received from API.");
    }

    return data;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get health score from AI. Please check the input values and try again.");
  }
}