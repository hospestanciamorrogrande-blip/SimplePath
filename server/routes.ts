import type { Express } from "express";
import { createServer, type Server } from "http";
import { setupAuth } from "./auth";
import { storage } from "./storage";
import { insertAnnouncementSchema, insertDocumentSchema, insertEventSchema, insertChatMessageSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  setupAuth(app);

  // Announcements routes
  app.get("/api/announcements", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const announcements = await storage.getAnnouncements();
      res.json(announcements);
    } catch (error) {
      res.status(500).json({ message: "Erro ao buscar comunicados" });
    }
  });

  app.post("/api/announcements", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    if (req.user?.role !== "admin" && req.user?.role !== "diretor") {
      return res.status(403).json({ message: "Acesso negado" });
    }

    try {
      const data = insertAnnouncementSchema.parse(req.body);
      const announcement = await storage.createAnnouncement(data, req.user.id);
      res.status(201).json(announcement);
    } catch (error) {
      res.status(400).json({ message: "Dados inválidos" });
    }
  });

  // Documents routes
  app.get("/api/documents", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const documents = await storage.getDocuments();
      res.json(documents);
    } catch (error) {
      res.status(500).json({ message: "Erro ao buscar documentos" });
    }
  });

  app.post("/api/documents", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const data = insertDocumentSchema.parse(req.body);
      const document = await storage.createDocument(data, req.user.id);
      res.status(201).json(document);
    } catch (error) {
      res.status(400).json({ message: "Dados inválidos" });
    }
  });

  // Events routes
  app.get("/api/events", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const events = await storage.getEvents();
      res.json(events);
    } catch (error) {
      res.status(500).json({ message: "Erro ao buscar eventos" });
    }
  });

  app.get("/api/events/today", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const events = await storage.getTodayEvents();
      res.json(events);
    } catch (error) {
      res.status(500).json({ message: "Erro ao buscar eventos de hoje" });
    }
  });

  app.post("/api/events", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const data = insertEventSchema.parse(req.body);
      const event = await storage.createEvent(data, req.user.id);
      res.status(201).json(event);
    } catch (error) {
      res.status(400).json({ message: "Dados inválidos" });
    }
  });

  // Stats route
  app.get("/api/stats", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const [announcements, documents, todayEvents] = await Promise.all([
        storage.getAnnouncements(3),
        storage.getDocuments(),
        storage.getTodayEvents(),
      ]);

      res.json({
        newAnnouncements: announcements.length,
        documents: documents.length,
        todayEvents: todayEvents.length,
        onlineUsers: 24, // This would typically come from a session store or real-time tracking
      });
    } catch (error) {
      res.status(500).json({ message: "Erro ao buscar estatísticas" });
    }
  });

  // Chat routes
  app.get("/api/chat/messages", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const messages = await storage.getChatMessages();
      res.json(messages);
    } catch (error) {
      res.status(500).json({ message: "Erro ao buscar mensagens" });
    }
  });

  app.post("/api/chat/messages", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const data = insertChatMessageSchema.parse(req.body);
      const message = await storage.sendChatMessage(data, req.user.id);
      res.status(201).json(message);
    } catch (error) {
      res.status(400).json({ message: "Dados inválidos" });
    }
  });

  // Simular usuários online
  app.get("/api/users/online", async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      // Em uma implementação real, isso viria de um sistema de presença
      const onlineUsers = [
        { id: "1", name: "Admin", role: "admin" },
        { id: "2", name: "João Silva", role: "diretor" },
        { id: "3", name: "Maria Santos", role: "psicologo" },
        { id: "4", name: "Carlos Lima", role: "admin" },
        { id: "5", name: "Ana Costa", role: "psicologo" },
      ];
      res.json(onlineUsers);
    } catch (error) {
      res.status(500).json({ message: "Erro ao buscar usuários online" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
