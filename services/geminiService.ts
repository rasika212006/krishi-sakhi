import { GoogleGenAI } from "@google/genai";
import { QuestVerificationResult, Scheme, WeatherData, Crop, ActivityLog } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getChatResponse = async (history: string[], message: string, language: string = 'en'): Promise<string> => {
  try {
    const model = 'gemini-3-flash-preview';
    
    let langInstruction = "Reply in English.";
    if (language === 'hi') langInstruction = "Reply in Hindi using Devanagari script (e.g., नमस्ते, आप कैसे हैं?). Do not use Latin script (Hinglish).";
    if (language === 'mr') langInstruction = "Reply in Marathi using Devanagari script (e.g., नमस्कार, तुम्ही कसे आहात?). Do not use Latin script.";

    const prompt = `You are Krishi Sakhi, a helpful and friendly agricultural expert assistant for Indian farmers. 
    
    Current System Language Code: ${language}
    STRICT OUTPUT INSTRUCTION: ${langInstruction}
    
    Conversation History:
    ${history.join('\n')}
    
    User Query: ${message}
    
    Answer simply and concisely (max 3-4 sentences), avoiding complex jargon. If the query is about farming, crops, weather, or government schemes, provide accurate advice.`;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "I'm sorry, I couldn't process that request. Please try again.";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "I am currently having trouble connecting to the satellite. Please try again later.";
  }
};

export const analyzePlantDisease = async (base64Image: string): Promise<string> => {
  try {
    const mimeType = 'image/jpeg'; 
    const data = base64Image.replace(/^data:image\/\w+;base64,/, "");

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: data
            }
          },
          {
            text: `Analyze this plant image efficiently.
            
            Return the output in this strict Markdown format:
            
            ### 🩺 Diagnosis: [Name of Disease or "Healthy"]
            **Confidence:** [High/Medium/Low]

            ### 🔍 Symptoms Detected:
            - [Symptom 1]
            - [Symptom 2]

            ### 💊 Treatment & Remedy:
            - **Organic:** [Organic solution]
            - **Chemical:** [Chemical solution if necessary]

            ### 🛡️ Prevention:
            - [Prevention tip]
            
            Keep it concise and helpful for a farmer.`
          }
        ]
      }
    });

    return response.text || "Could not analyze the image.";
  } catch (error) {
    console.error("Gemini Vision Error:", error);
    return "Failed to analyze the image. Please try again.";
  }
};

export const verifyQuestSubmission = async (base64Image: string, questTitle: string, questDescription: string): Promise<QuestVerificationResult> => {
  try {
    const mimeType = 'image/jpeg';
    const data = base64Image.replace(/^data:image\/\w+;base64,/, "");

    const prompt = `You are an Agricultural Sustainability Auditor. 
    A farmer has uploaded this image as proof for the quest: "${questTitle}".
    Quest Description: "${questDescription}".

    Analyze the image. Does it visually confirm that the user has performed this action? 
    (e.g., if the quest is "Drip Irrigation", do you see drip lines? If "Organic Compost", do you see compost/manure?)

    Return ONLY a JSON object with this structure:
    {
      "verified": boolean,
      "confidence": number, 
      "feedback": "string (A short, encouraging message confirming what you see, or explaining why it was rejected)"
    }
    Confidence should be between 0 and 100. If verified is true, feedback should be celebratory. If false, be helpful.
    DO NOT use markdown formatting (no \`\`\`json). Just return the raw JSON string.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { inlineData: { mimeType, data } },
          { text: prompt }
        ]
      }
    });

    let text = response.text || '{}';
    // Clean up potential markdown formatting just in case
    text = text.replace(/```json/g, '').replace(/```/g, '').trim();

    const result = JSON.parse(text);
    return {
      verified: result.verified || false,
      confidence: result.confidence || 0,
      feedback: result.feedback || "Unable to verify. Please try again."
    };

  } catch (error) {
    console.error("Quest Verification Error:", error);
    return {
      verified: false,
      confidence: 0,
      feedback: "AI Verification failed. Please ensure the image is clear."
    };
  }
};

export interface SchemeRecommendation {
  schemeId: string;
  matchScore: number;
  reason: string;
}

export const getSchemeRecommendations = async (userProfile: any, availableSchemes: Scheme[]): Promise<SchemeRecommendation[]> => {
  try {
    const prompt = `You are an expert Government Scheme Consultant for farmers in India.
    
    User Profile:
    - State: ${userProfile.state}
    - Land Area: ${userProfile.landArea} acres
    - Farmer Category: ${userProfile.category}
    - Crops: ${userProfile.crops}
    - Specific Needs: ${userProfile.needs || 'General welfare'}

    Available Schemes (JSON):
    ${JSON.stringify(availableSchemes.map(s => ({ id: s.id, name: s.name, eligibility: s.eligibility, description: s.description })))}

    Task:
    Analyze the user profile against the eligibility criteria of the available schemes.
    Select the Top 3-5 most relevant schemes.
    
    Return a JSON array with this structure:
    [
      {
        "schemeId": "string (id from input)",
        "matchScore": number (0-100),
        "reason": "string (A single sentence explaining why they are eligible, e.g., 'You qualify because you have less than 5 acres' or 'Specific to your state')"
      }
    ]`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text || '[]');
  } catch (error) {
    console.error("Scheme Recommendation Error:", error);
    return [];
  }
};

export interface SmartAdvisoryResponse {
  pestForecast: {
    riskLevel: 'High' | 'Medium' | 'Low';
    condition: string;
    description: string;
    action: string;
  };
  cropManagement: Array<{
    cropName: string;
    stage: string;
    advice: string;
  }>;
}

export const generateSmartAdvisory = async (weather: WeatherData, crops: Crop[]): Promise<SmartAdvisoryResponse> => {
  try {
    const prompt = `You are an expert agricultural advisor for Indian farmers.
    
    Current Weather in ${weather.location}:
    - Temperature: ${weather.current.temp}°C
    - Humidity: ${weather.current.humidity}%
    - Wind Speed: ${weather.current.windSpeed} km/h
    - Condition: ${weather.current.conditionCode} (WMO Code)
    
    Farmers Crops:
    ${crops.length > 0 ? JSON.stringify(crops.map(c => ({ name: c.name, stage: c.stage, health: c.health }))) : "No specific crops added yet. Assume typical seasonal crops for the region (e.g., Rice, Coconut)."}
    
    Analyze the weather and crop data. 
    1. Predict pest/disease risks based on weather (e.g., high humidity -> fungal risk, high temp -> pest proliferation).
    2. Provide specific management advice for the specific crops listed.
    
    Return a valid JSON object with this exact structure:
    {
      "pestForecast": {
        "riskLevel": "High" (or "Medium", "Low"),
        "condition": "Name of potential threat (e.g. Fungal Leaf Spot, Stem Borer)",
        "description": "Short explanation of why weather favors this.",
        "action": "One key preventive action."
      },
      "cropManagement": [
        { "cropName": "Crop Name", "stage": "Stage", "advice": "Specific short advice regarding water/fertilizer/care" }
      ]
    }`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Advisory Gen Error", error);
    // Return safe default
    return {
        pestForecast: { riskLevel: 'Low', condition: 'Stable Conditions', description: 'Weather is favorable for most crops.', action: 'Continue regular monitoring.' },
        cropManagement: []
    };
  }
};

export const getSuggestedActivities = async (weather: WeatherData, crops: Crop[]): Promise<ActivityLog[]> => {
  try {
    const prompt = `You are a smart Farm Manager AI.
    
    Current Weather: 
    - Temp: ${weather.current.temp}°C
    - Humidity: ${weather.current.humidity}%
    - Condition Code: ${weather.current.conditionCode}
    
    My Crops:
    ${JSON.stringify(crops.map(c => ({ name: c.name, stage: c.stage })))}

    Based on this, generate 3 specific, high-priority farming tasks for TODAY.
    Focus on immediate needs like irrigation (if hot/dry), drainage (if raining), fertilizer application (if stage appropriate), or pest checks.

    Return a JSON array where each object matches:
    {
      "title": "string (Short action title, e.g. 'Irrigate Rice')",
      "description": "string (Specific details on why and how much)",
      "type": "fertilizer" | "water" | "harvest" | "planting" | "other"
    }
    
    Do NOT include ids or dates, I will handle that.`;

    const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: { responseMimeType: "application/json" }
    });
    
    const raw: any[] = JSON.parse(response.text || '[]');
    return raw.map((item, index) => ({
        id: Date.now().toString() + index,
        date: new Date().toISOString().split('T')[0], // Today's date
        title: item.title,
        description: item.description,
        type: item.type || 'other',
        status: 'pending'
    }));

  } catch (error) {
      console.error("Activity Generation Error", error);
      return [];
  }
};