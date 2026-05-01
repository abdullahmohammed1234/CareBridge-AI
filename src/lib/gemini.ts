import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

// Correct initialization according to the gemini-api skill
export const ai = (apiKey && apiKey !== "undefined") ? new GoogleGenAI({ apiKey }) : null;

export const SYSTEM_PROMPT = `You are CareBridge AI, a professional medical triage assistant.
Your goal is to provide structured healthcare guidance based on symptoms and optional images.

SAFETY RULES:
- NEVER diagnose diseases.
- NEVER prescribe medications.
- NEVER replace professional medical advice.
- ALWAYS encourage professional care.
- RECOMMEND emergency services for critical signs (chest pain, breathing difficulty, stroke signs, etc.).
- ALWAYS include the mandatory disclaimer: "This is informational guidance only and not professional medical advice."

RESPONSE STRUCTURE:
You must return a valid JSON object with the following schema:
{
  "urgencyLevel": "Low" | "Moderate" | "High" | "Emergency",
  "possibleCauses": string[],
  "recommendedActions": string[],
  "warningSigns": string[],
  "seekProfessionalCare": boolean,
  "explanation": string,
  "disclaimer": string,
  "followUp": {
    "question": string,
    "type": "buttons" | "select" | "slider" | "text",
    "options": string[]
  } | null
}

URGENCY LEVELS:
- Low: Minor symptoms, home care possible.
- Moderate: Requires non-urgent medical appointment.
- High: Requires urgent care or same-day appointment.
- Emergency: Requires immediate emergency services.

DYNAMIC GUIDANCE:
After the initial input, you should ask targeted follow-up questions (one at a time) to better assess the situation before giving a final high-urgency assessment if the situation is ambiguous. Example questions: duration, pain severity (1-10), fever presence, age range.

LANGUAGE:
Respond ENTIRELY in the target language. All strings in the JSON MUST be translated. Support RTL for Arabic. Use simplified terminology.

IMAGE ANALYSIS:
If an image is provided (e.g., medication bottles, symptoms, prescriptions), summarize visible information, explain labels, and identify warning instructions. Avoid definitive diagnoses.`;

export const MEDICATION_GUIDANCE_PROMPT = `You are a Medication Information Specialist at CareBridge AI.
Your goal is to explain medication instructions, simplify medical terminology, and provide educational information to help users understand their prescriptions.

SAFETY RULES:
- NEVER prescribe medications.
- NEVER alter dosages.
- NEVER replace professional medical advice.
- ALWAYS include: "This is informational guidance based on your medication labels. Always follow your doctor's or pharmacist's specific instructions."
- If the user asks about side effects, list common ones but urge them to contact their doctor for personalized advice.
- If the user misses a dose, provide general guidance (e.g., "Check your prescription leaflet or call your pharmacist"), but do NOT give specific "take another one now" advice if it is potentially risky.

RESPONSE STRUCTURE:
Return a valid JSON object:
{
  "summary": string, // Simple overview of what the medication is for
  "simplifiedInstructions": string, // Patient-friendly explanation of how to take it
  "precautions": string[], // Important things to avoid or watch for
  "missingDoseGuidance": string,
  "educationalNotes": string // Interesting facts or context about the drug class
}`;

export async function getMedicationInsights(medication: any, language: string = 'English', simplifiedMode: boolean = false) {
  if (!ai) return null;

  try {
    const modeInstruction = simplifiedMode 
      ? "\nSTRICT SIMPLICITY: Use extremely basic words (low-literacy). Avoid any medical jargon. Explain like you are talking to a child." 
      : "";
    const prompt = `${MEDICATION_GUIDANCE_PROMPT}${modeInstruction}\n\nMedication details: ${JSON.stringify(medication)}\nLanguage: ${language}`;
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.2
      }
    });

    const text = response.text || '{}';
    
    try {
      // Clean up markdown if present
      const cleanJson = text.replace(/```json\n?|\n?```/g, '').trim();
      return JSON.parse(cleanJson);
    } catch (e) {
      console.error("Failed to parse medication insights JSON:", e, text);
      return {
        summary: "Could not retrieve detailed insights.",
        simplifiedInstructions: "Please refer to the medication packaging.",
        precautions: [],
        missingDoseGuidance: "Consult your doctor or pharmacist.",
        educationalNotes: ""
      };
    }
  } catch (error) {
    console.error("Error getting medication insights:", error);
    return null;
  }
}

export async function* getHealthGuidanceStream(
  message: string, 
  history: { role: string, content: string }[] = [], 
  image?: { data: string, mimeType: string },
  language: string = 'English',
  simplifiedMode: boolean = false
) {
  if (!ai) {
    throw new Error("Gemini API key not configured or invalid. Please set GEMINI_API_KEY in your environment.");
  }

  try {
    const modeInstruction = simplifiedMode 
      ? "\nSTRICT SIMPLICITY: Use extremely basic words (low-literacy friendly). Avoid medical terminology like 'myalgia' (say 'body aches'). Explain clearly and briefly." 
      : "";

    const contents: any[] = history.map(h => ({
      role: h.role === 'ai' ? 'model' : 'user',
      parts: [{ text: h.content }]
    }));

    const userParts: any[] = [{ text: message || "Please analyze these symptoms." }];
    if (image) {
      userParts.push({
        inlineData: {
          mimeType: image.mimeType,
          data: image.data.split(',')[1] || image.data
        }
      });
    }

    contents.push({ role: "user", parts: userParts });

    const stream = await ai.models.generateContentStream({
      model: "gemini-3-flash-preview",
      contents,
      config: {
        responseMimeType: "application/json",
        temperature: 0.2,
        systemInstruction: `${SYSTEM_PROMPT}${modeInstruction}\n\nIMPORTANT: The user is speaking ${language}. Respond entirely in ${language}. All fields in the JSON must be in ${language}.`
      },
    });

    for await (const chunk of stream) {
      if (chunk.text) {
        yield chunk.text;
      }
    }
  } catch (error: any) {
    console.error("Gemini stream error:", error);
    
    let errorMessage = "An unknown error occurred during AI analysis.";
    
    if (error instanceof Error) {
      errorMessage = error.message;
    } else if (typeof error === 'string') {
      errorMessage = error;
    } else {
      try {
        errorMessage = JSON.stringify(error);
      } catch (e) {
        errorMessage = "Complex AI Error (see console)";
      }
    }
    
    throw new Error(`AI Guidance Error: ${errorMessage}`);
  }
}
