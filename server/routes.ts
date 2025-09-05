import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertMessageSchema, insertVoiceFeedbackSchema } from "@shared/schema";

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
      
      // Generate AI response for user messages
      if (validatedData.sender === 'user') {
        setTimeout(async () => {
          let responseContent = "I'm here to help! How can I assist you today?";
          
          // Handle specific Hindi temperature query - respond to Hindi temperature queries
          if (validatedData.language === 'hi' && (
              validatedData.content === 'aaj ka tapman kya hain aap bata sakte hain' ||
              validatedData.content.toLowerCase().includes('तापमान') ||
              validatedData.content.toLowerCase().includes('tapman') ||
              validatedData.content.toLowerCase().includes('temperature')
          )) {
            responseContent = "ajj 32 degree celcius hain";
          }
          
          await storage.createMessage({
            content: responseContent,
            sender: 'assistant',
            language: validatedData.language,
            isVoiceInput: false,
          });
        }, 1500);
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
