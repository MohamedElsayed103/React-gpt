
import { GoogleGenAI, Chat } from "@google/genai";

let chatInstance: Chat | null = null;

const getChatInstance = (): Chat => {
    if (!chatInstance) {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
        chatInstance = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: 'You are a helpful and creative assistant. Provide informative and engaging responses.',
            },
        });
    }
    return chatInstance;
};

export const runChat = async (prompt: string): Promise<string> => {
    try {
        const chat = getChatInstance();
        const response = await chat.sendMessage({ message: prompt });
        return response.text;
    } catch (error) {
        console.error("Gemini Chat Error:", error);
        return "Sorry, I encountered an error. Please try again.";
    }
};


export const generateImage = async (prompt: string): Promise<string | null> => {
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: prompt,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/png',
                aspectRatio: '1:1',
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
            return `data:image/png;base64,${base64ImageBytes}`;
        }
        return null;

    } catch (error) {
        console.error("Gemini Image Generation Error:", error);
        return null;
    }
};

// Function to reset the chat session if needed
export const resetChat = () => {
    chatInstance = null;
};
