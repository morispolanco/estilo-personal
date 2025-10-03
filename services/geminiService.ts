import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisReport } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    summary: { type: Type.STRING },
    keyTraits: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    detailedAnalysis: {
      type: Type.OBJECT,
      properties: {
        lexicalAnalysis: {
          type: Type.OBJECT,
          properties: {
            richness: { type: Type.NUMBER },
            description: { type: Type.STRING },
          },
        },
        syntacticAnalysis: {
          type: Type.OBJECT,
          properties: {
            avgSentenceLength: { type: Type.NUMBER },
            complexity: { type: Type.NUMBER },
            voiceUsage: {
              type: Type.OBJECT,
              properties: {
                active: { type: Type.NUMBER },
                passive: { type: Type.NUMBER },
              },
            },
          },
        },
        punctuationAnalysis: {
          type: Type.OBJECT,
          properties: {
            comma: { type: Type.NUMBER },
            period: { type: Type.NUMBER },
            colon: { type: Type.NUMBER },
            semicolon: { type: Type.NUMBER },
            emDash: { type: Type.NUMBER },
          },
        },
        psychologicalProfile: {
          type: Type.OBJECT,
          properties: {
            sentiment: { type: Type.STRING },
            formality: { type: Type.STRING },
            tone: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
        },
      },
    },
  },
};

export const analyzeText = async (text: string): Promise<AnalysisReport> => {
  let jsonText = '';
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Realiza un análisis lingüístico forense del siguiente texto. Sigue el modelo de ejemplo para la estructura y el contenido. El texto a analizar se encuentra a continuación, delimitado por '---'.

---
${text}
---
`,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        systemInstruction: "Eres un experto en lingüística forense. Tu tarea es analizar el texto proporcionado y devolver un informe detallado en un formato JSON estructurado. No agregues ningún comentario fuera de la estructura JSON. Los porcentajes deben ser números sin el símbolo '%'. Tu respuesta DEBE ser únicamente el objeto JSON.",
      },
    });
    
    jsonText = response.text.trim();

    // Clean the response in case the model wraps it in markdown code blocks
    if (jsonText.startsWith('```') && jsonText.endsWith('```')) {
        jsonText = jsonText.slice(3, -3).trim();
        if (jsonText.startsWith('json')) {
            jsonText = jsonText.slice(4).trim();
        }
    }
    
    return JSON.parse(jsonText) as AnalysisReport;
  } catch (error) {
    console.error("Error analyzing text:", error);
    if (error instanceof SyntaxError) {
      console.error("Problematic JSON string received from API:", jsonText);
    }
    throw new Error("No se pudo analizar el texto. La respuesta del modelo no era un JSON válido. Por favor, inténtalo de nuevo.");
  }
};


export const createStyle = async (analysis: AnalysisReport): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Basado en el siguiente análisis lingüístico forense, crea y describe un estilo de escritura específico. El objetivo es definir un estilo objetivo para reescribir otros textos. Dale un nombre (ej. 'Prosa Académica Crítica', 'Tono Periodístico de Investigación') y proporciona una descripción concisa de un párrafo de sus características clave que pueda ser utilizada como guía. Análisis: ${JSON.stringify(analysis, null, 2)}`,
            config: {
                systemInstruction: "Eres un experto en estilos de escritura y retórica. Tu única tarea es definir un estilo de escritura basado en el análisis proporcionado. Responde únicamente con el nombre del estilo en una etiqueta <h4> y la descripción en una etiqueta <p>.",
            },
        });
        return response.text;
    } catch (error) {
        console.error("Error creating style:", error);
        throw new Error("No se pudo crear el estilo de escritura. Por favor, inténtalo de nuevo.");
    }
};

export const adaptText = async (textToAdapt: string, styleDescription: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Aquí está el estilo de escritura objetivo:
---
${styleDescription}
---

Ahora, por favor reescribe el siguiente texto para que se ajuste a ese estilo. El texto reescrito debe tratar sobre el mismo tema y transmitir la misma información central. No agregues frases introductorias o finales como 'Aquí está el texto reescrito:'. Simplemente proporciona el texto adaptado directamente.

Texto original para adaptar:
---
${textToAdapt}
---`,
            config: {
                systemInstruction: "Eres un experto en adaptación de textos. Tu tarea es reescribir el texto del usuario para que coincida perfectamente con la descripción del estilo de escritura proporcionado. Cíñete estrictamente a la guía de estilo."
            }
        });
        return response.text;
    } catch (error) {
        console.error("Error adapting text:", error);
        throw new Error("No se pudo adaptar el texto. Por favor, inténtalo de nuevo.");
    }
};