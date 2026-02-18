
import { GoogleGenAI, Type } from "@google/genai";
import { MoleculeData } from "../types";

const API_KEY = process.env.API_KEY || "";

export const generateMoleculeData = async (): Promise<MoleculeData> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: "Synthesize a new, non-existent alchemical compound for a project called 'Hydrogenium alchemy'. It must be a mixture of Hydrogen and other exotic fictional elements. Provide scientific data and a prompt for a 1980s style chemical diagram.",
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "A unique, creative name for the compound." },
          formula: { type: Type.STRING, description: "The chemical formula (e.g., H2Xo3)." },
          molecularMass: { type: Type.NUMBER, description: "Hypothetical mass in amu." },
          valence: { type: Type.STRING, description: "Valence shell configuration or state." },
          activityProbability: { type: Type.NUMBER, description: "Percentage of reaction likelihood (0-100)." },
          aggressiveness: { type: Type.NUMBER, description: "Chemical reactivity/volatility (0-100)." },
          inertness: { type: Type.NUMBER, description: "Stability and resistance to change (0-100)." },
          description: { type: Type.STRING, description: "A short scientific description of the compound's properties." },
          visualPrompt: { type: Type.STRING, description: "Description of the specific atomic arrangement for this molecule. Mention atom colors (Red, Blue, Yellow, White) and bond structure." }
        },
        required: ["name", "formula", "molecularMass", "valence", "activityProbability", "aggressiveness", "inertness", "description", "visualPrompt"],
      }
    }
  });

  return JSON.parse(response.text) as MoleculeData;
};

export const generateMoleculeImage = async (prompt: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          text: `A vintage 1980s school chemistry textbook scientific diagram of a molecule. STYLE: Flat 2D vector, minimalist, no 3D effects, no glows, no gradients. BACKGROUND: Solid high-contrast black background. ELEMENTS: Solid matte-colored circles representing atoms (White for Hydrogen, specific primary colors for others) connected by simple thick white lines representing bonds. LAYOUT: Centered schematic, strictly 2D. TEXTURE: Sharp edges, slightly grainy matte finish typical of 80s print. SUBJECT: ${prompt}.`,
        },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1"
      }
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  
  throw new Error("Failed to generate image.");
};
