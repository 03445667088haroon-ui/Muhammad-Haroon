
import { GoogleGenAI } from "@google/genai";
import { Transaction, CardDetails } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getFinancialInsight = async (transactions: Transaction[], card: CardDetails, query: string) => {
  try {
    const summary = transactions.map(t => `${t.date}: ${t.merchant} (${t.amount})`).join(', ');
    const prompt = `
      You are a smart financial advisor for a premium banking app called Nexus.
      Current Card Details: Holder: ${card.cardHolder}, Balance: ${card.balance}, Limit: ${card.limit}.
      Recent Transactions: ${summary}.
      
      The user is asking: "${query}"
      
      Provide a helpful, concise, and professional response. 
      If they ask about spending trends, use the transaction data provided. 
      Be encouraging but realistic.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble analyzing your data right now. Please try again later.";
  }
};
