import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Basic status route
  app.get(api.status.get.path, async (req, res) => {
    const status = await storage.getStatus();
    res.json(status);
  });

  return httpServer;
}
