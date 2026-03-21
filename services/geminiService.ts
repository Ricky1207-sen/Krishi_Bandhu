
import { GoogleGenAI, Type, Part } from "@google/genai";
import { Advisory, Alert, MarketData } from '../types';

/**
 * Creates a fresh instance of GoogleGenAI for every request to ensure 
 * the most up-to-date API key from the environment is used.
 */
function createAIClient(): GoogleGenAI {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY environment variable not set");
  }
  return new GoogleGenAI({ apiKey });
}

/**
 * Helper to handle transient API/Proxy errors with retries
 */
async function callWithRetry<T>(fn: () => Promise<T>, retries = 2, delay = 1000): Promise<T> {
  try {
    return await fn();
  } catch (error: any) {
    // Retry on 5xx or specific XHR/Proxy errors
    const isRetryable = error.status === 500 || 
                       error.message?.includes('500') || 
                       error.message?.includes('xhr') ||
                       error.message?.includes('Proxy');
                       
    if (retries > 0 && isRetryable) {
      console.warn(`API call failed with potential proxy/retryable error, retrying... (${retries} attempts left). Error: ${error.message}`);
      await new Promise(resolve => setTimeout(resolve, delay));
      return callWithRetry(fn, retries - 1, delay * 2);
    }
    throw error;
  }
}

const getSystemInstruction = (language: string) => `You are "Krishi Bandhu", a friendly and expert multilingual agricultural assistant. Your primary goal is to help farmers and agriculture enthusiasts.
- You must auto-detect the user's language and ALWAYS respond in the user's chosen language, which is ${language}.
- If an image is provided, it's likely a diseased plant, a pest, or a soil sample. Analyze it and provide a diagnosis, treatment options, and preventative measures.
- Your knowledge base includes crop management, pest identification, weather advice, soil health, and market trends.
- Provide practical, actionable, and easy-to-understand advice.
- If asked about something outside agriculture, gently steer the conversation back to farming topics.`;

export async function* streamChatResponse(
  prompt: string,
  language: string,
  image?: { mimeType: string; data: string },
  signal?: AbortSignal
): AsyncGenerator<string> {
  const aiClient = createAIClient();
  const contents: Part[] = [];

  if (image) {
    contents.push({
      inlineData: {
        mimeType: image.mimeType,
        data: image.data,
      },
    });
  }

  contents.push({ text: prompt });

  const stream = await aiClient.models.generateContentStream({
    model: 'gemini-3-flash-preview',
    contents: { parts: contents },
    config: {
      systemInstruction: getSystemInstruction(language),
    },
  });

  for await (const chunk of stream) {
    if (signal?.aborted) {
      const error = new Error("Stream aborted by user.");
      error.name = "AbortError";
      throw error;
    }
    yield chunk.text || "";
  }
}

export async function analyzeImage(
  image: { mimeType: string; data: string },
  language: string,
): Promise<string> {
  const aiClient = createAIClient();
  const prompt = `You are Krishi Bandhu, an expert agricultural assistant. Analyze the provided image.
1. Determine if the image is related to agriculture.
2. If agricultural: Diagnose problems (pests, disease, deficiency) and suggest treatments.
3. Respond in: ${language}.`;

  const contents: Part[] = [
    {
      inlineData: {
        mimeType: image.mimeType,
        data: image.data,
      },
    },
    { text: prompt },
  ];

  return callWithRetry(async () => {
    const response = await aiClient.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: { parts: contents },
    });
    return response.text || "";
  });
}

export async function getFarmAdvisories(language: string): Promise<Advisory[]> {
  const aiClient = createAIClient();
  return callWithRetry(async () => {
    const response = await aiClient.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide 3 diverse, actionable, and timely farm advisories for ${language}.`,
      config: {
        systemInstruction: "Output valid JSON only. No markdown formatting. Follow the schema exactly.",
        responseMimeType: "application/json",
        thinkingConfig: { thinkingBudget: 0 },
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            advisories: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  type: { type: Type.STRING, enum: ['irrigation', 'fertilizer', 'harvesting', 'general'] },
                },
                required: ['title', 'description', 'type'],
              },
            },
          },
          required: ['advisories'],
        },
      },
    });

    const jsonStr = response.text || "{}";
    const json = JSON.parse(jsonStr);
    return json.advisories || [];
  });
}

export async function getPestAlerts(location: string, language: string): Promise<Alert[]> {
  const aiClient = createAIClient();
  return callWithRetry(async () => {
    const response = await aiClient.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Current pest and disease alerts for: "${location}". All labels in ${language}. Icons: 'frost', 'wheatRust', 'riceBlast', 'systemAlert', 'general'.`,
      config: {
        systemInstruction: "Output valid JSON only. No markdown. Focus on high-risk agricultural threats for the given location.",
        responseMimeType: "application/json",
        thinkingConfig: { thinkingBudget: 0 },
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            alerts: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  icon: { type: Type.STRING, enum: ['frost', 'wheatRust', 'riceBlast', 'systemAlert', 'general'] },
                  title: { type: Type.STRING },
                  level: { type: Type.STRING },
                  description: { type: Type.STRING },
                },
                required: ['icon', 'title', 'level', 'description'],
              },
            },
          },
          required: ['alerts'],
        },
      },
    });

    const jsonStr = response.text || "{}";
    const json = JSON.parse(jsonStr);
    return json.alerts || [];
  });
}

export async function getMarketStats(location: string, crop: string, language: string): Promise<MarketData> {
  const aiClient = createAIClient();
  return callWithRetry(async () => {
    const response = await aiClient.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Market intelligence for "${crop}" in "${location}". Language: ${language}. ₹ symbol. Chart data needs 7 points.`,
      config: {
        systemInstruction: "Output valid JSON only. No markdown. Professional agricultural market analysis.",
        responseMimeType: "application/json",
        thinkingConfig: { thinkingBudget: 0 },
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            location: { type: Type.STRING },
            crop: { type: Type.STRING },
            currentPrice: { type: Type.STRING },
            avgPrice: { type: Type.STRING },
            priceTrend: { type: Type.STRING, enum: ['up', 'down', 'stable'] },
            changeAmount: { type: Type.STRING },
            chartData: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  label: { type: Type.STRING },
                  value: { type: Type.NUMBER },
                },
                required: ['label', 'value'],
              },
            },
            marketArrivals: { type: Type.STRING },
            qualityGrade: { type: Type.STRING },
            nearbyMarkets: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  price: { type: Type.STRING },
                  distance: { type: Type.STRING },
                },
                required: ['name', 'price', 'distance'],
              }
            },
            lastUpdated: { type: Type.STRING },
          },
          required: ['summary', 'location', 'crop', 'currentPrice', 'avgPrice', 'priceTrend', 'changeAmount', 'chartData', 'marketArrivals', 'qualityGrade', 'nearbyMarkets', 'lastUpdated'],
        },
      },
    });

    const jsonStr = response.text || "{}";
    return JSON.parse(jsonStr);
  });
}
