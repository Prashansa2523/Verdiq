
import { GoogleGenerativeAI } from "@google/generative-ai";

// TODO: Replace with your actual API Key
const API_KEY = "YOUR_GEMINI_API_KEY";

const genAI = new GoogleGenerativeAI(API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-pro" });

export const getGeminiResponse = async (input, history = [], userContext = null) => {
    if (API_KEY.includes("YOUR_")) {
        console.warn("Gemini API Key is missing. Returning mock response.");
        return "I am Verdiq Assistant. I see you haven't added my brain (API Key) yet! Please add your Gemini API Key in src/services/aiService.js to unlock my full potential. For now, remember to Reduce, Reuse, and Recycle! 🌱";
    }

    try {
        let chatHistory = history.map(msg => ({
            role: msg.role === 'user' ? 'user' : 'model',
            parts: [{ text: msg.text }],
        }));

        // ... (rest of the logic remains the same, need to be careful with replace_file_content scope)
        // actually, I'll just rewrite the function start and wrap the try/catch.

        let parts = [{ text: input }];
        if (userContext && history.length === 0) {
            // ... context logic
            const contextPrompt = `[System: You are Verdiq Assistant. User Data: Green Score ${userContext.greenScore}, Carbon ${userContext.carbonScore}kg, Water Risk ${userContext.waterRisk}. Act as a sustainability expert.]\n\n`;
            parts = [{ text: contextPrompt + input }];
        }

        const chat = model.startChat({
            history: chatHistory,
            generationConfig: {
                maxOutputTokens: 500,
            },
        });

        const result = await chat.sendMessage(parts[0].text);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("Error fetching Gemini response:", error);
        return "I'm having trouble connecting to the green network right now. Please try again later.";
    }
};
