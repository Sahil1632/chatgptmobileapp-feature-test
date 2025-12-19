import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertMessageSchema, insertVoiceFeedbackSchema } from "@shared/schema";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all messages
  app.get("/api/messages", async (req, res) => {
    try {
      const messages = await storage.getMessages();
      res.json(messages);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch messages" });
    }
  });

  // Create a new message
  app.post("/api/messages", async (req, res) => {
    try {
      const validatedData = insertMessageSchema.parse(req.body);
      const message = await storage.createMessage(validatedData);
      
      // Generate AI response for user messages asynchronously
      if (validatedData.sender === 'user') {
        setImmediate(async () => {
          try {
            // Get all messages for context
            const allMessages = await storage.getMessages();
            const chatHistory = allMessages.map(m => ({
              role: m.sender === 'user' ? 'user' as const : 'assistant' as const,
              content: m.content,
            }));

            // Ensure current user message is in history
            if (!chatHistory.find(m => m.content === validatedData.content)) {
              chatHistory.push({
                role: 'user',
                content: validatedData.content,
              });
            }

            console.log(`[OpenAI] Generating response for: "${validatedData.content.substring(0, 50)}..."`);

            // Call OpenAI API
            const response = await openai.chat.completions.create({
              model: "gpt-5.1",
              messages: chatHistory,
              max_completion_tokens: 2048,
            });

            const responseContent = response.choices[0]?.message?.content;
            
            if (!responseContent) {
              throw new Error('No content in OpenAI response');
            }

            console.log(`[OpenAI] Successfully generated response: "${responseContent.substring(0, 50)}..."`);

            // Save AI response
            const aiMessage = await storage.createMessage({
              content: responseContent,
              sender: 'assistant',
              language: validatedData.language,
              isVoiceInput: false,
            });

            console.log(`[OpenAI] Message saved with ID: ${aiMessage.id}`);
          } catch (aiError) {
            const errorMsg = aiError instanceof Error ? aiError.message : String(aiError);
            console.error(`[OpenAI] API Error: ${errorMsg}`, aiError);
            
            // Save fallback response
            try {
              await storage.createMessage({
                content: "I apologize, but I encountered an issue processing your request. Please try again.",
                sender: 'assistant',
                language: validatedData.language,
                isVoiceInput: false,
              });
            } catch (fallbackError) {
              console.error(`[OpenAI] Failed to save fallback message:`, fallbackError);
            }
          }
        });
      }
      
      res.json(message);
    } catch (error) {
      res.status(400).json({ message: "Invalid message data" });
    }
  });

  // Submit voice feedback
  app.post("/api/voice-feedback", async (req, res) => {
    try {
      const validatedData = insertVoiceFeedbackSchema.parse(req.body);
      const feedback = await storage.createVoiceFeedback(validatedData);
      res.json(feedback);
    } catch (error) {
      res.status(400).json({ message: "Invalid feedback data" });
    }
  });

  // Get voice feedback analytics
  app.get("/api/voice-feedback", async (req, res) => {
    try {
      const feedback = await storage.getVoiceFeedback();
      res.json(feedback);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch feedback" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
