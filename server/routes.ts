import express, { type Express, type Request, type Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertChatMessageSchema } from "@shared/schema";
import { generateHealthResponse } from "./openai";
import z from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // API routes with /api prefix
  const apiRouter = express.Router();

  // User routes
  apiRouter.post("/users", async (req: Request, res: Response) => {
    try {
      const validatedData = insertUserSchema.parse(req.body);
      const user = await storage.createUser(validatedData);
      res.status(201).json(user);
    } catch (error) {
      res.status(400).json({ message: error instanceof Error ? error.message : "Invalid user data" });
    }
  });

  apiRouter.get("/users/:id", async (req: Request, res: Response) => {
    const userId = parseInt(req.params.id);
    if (isNaN(userId)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    const user = await storage.getUser(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  });

  // Health categories routes
  apiRouter.get("/health-categories", async (_req: Request, res: Response) => {
    const categories = await storage.getHealthCategories();
    res.json(categories);
  });

  // Health insights routes
  apiRouter.get("/health-insights/:userId", async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    if (isNaN(userId)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    const insights = await storage.getHealthInsightsByUserId(userId);
    res.json(insights);
  });

  // Chat message routes
  apiRouter.get("/chat/:userId", async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    if (isNaN(userId)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    const limit = req.query.limit ? parseInt(req.query.limit as string) : undefined;
    const messages = await storage.getChatMessagesByUserId(userId, limit);
    res.json(messages);
  });

  apiRouter.post("/chat", async (req: Request, res: Response) => {
    try {
      const validatedData = insertChatMessageSchema.parse(req.body);
      const message = await storage.createChatMessage(validatedData);
      
      // If this is a user message, generate an AI response
      if (message.sender === "user") {
        // Get user context if available
        const user = await storage.getUser(message.userId);
        
        // Generate AI response using OpenAI
        const aiResponse = await generateHealthResponse(message.content, user);
        
        // Save AI response to database
        const aiMessage = await storage.createChatMessage({
          userId: message.userId,
          content: aiResponse.message,
          sender: "ai",
          metadata: {
            recommendations: aiResponse.recommendations || [],
            infoCards: aiResponse.infoCards || [],
            disclaimer: aiResponse.disclaimer || ""
          }
        });
        
        // Return both messages
        res.status(201).json({
          userMessage: message,
          aiMessage: aiMessage
        });
      } else {
        res.status(201).json(message);
      }
    } catch (error) {
      res.status(400).json({ message: error instanceof Error ? error.message : "Invalid message data" });
    }
  });

  // Use the API router
  app.use("/api", apiRouter);

  const httpServer = createServer(app);
  return httpServer;
}
