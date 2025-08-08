import { users, announcements, documents, events, type User, type InsertUser, type Announcement, type InsertAnnouncement, type Document, type InsertDocument, type Event, type InsertEvent } from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, gte, lt } from "drizzle-orm";
import session from "express-session";
import connectPg from "connect-pg-simple";
import { pool } from "./db";

const PostgresSessionStore = connectPg(session);

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getAnnouncements(limit?: number): Promise<Announcement[]>;
  createAnnouncement(announcement: InsertAnnouncement, authorId: string): Promise<Announcement>;
  
  getDocuments(limit?: number): Promise<Document[]>;
  createDocument(document: InsertDocument, uploadedById: string): Promise<Document>;
  
  getEvents(date?: Date): Promise<Event[]>;
  getTodayEvents(): Promise<Event[]>;
  createEvent(event: InsertEvent, createdById: string): Promise<Event>;
  
  sessionStore: session.SessionStore;
}

export class DatabaseStorage implements IStorage {
  sessionStore: session.SessionStore;

  constructor() {
    this.sessionStore = new PostgresSessionStore({ 
      pool, 
      createTableIfMissing: true 
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async getAnnouncements(limit: number = 10): Promise<Announcement[]> {
    return await db.select()
      .from(announcements)
      .orderBy(desc(announcements.createdAt))
      .limit(limit);
  }

  async createAnnouncement(announcement: InsertAnnouncement, authorId: string): Promise<Announcement> {
    const [newAnnouncement] = await db
      .insert(announcements)
      .values({ ...announcement, authorId })
      .returning();
    return newAnnouncement;
  }

  async getDocuments(limit: number = 10): Promise<Document[]> {
    return await db.select()
      .from(documents)
      .orderBy(desc(documents.createdAt))
      .limit(limit);
  }

  async createDocument(document: InsertDocument, uploadedById: string): Promise<Document> {
    const [newDocument] = await db
      .insert(documents)
      .values({ ...document, uploadedById })
      .returning();
    return newDocument;
  }

  async getEvents(date?: Date): Promise<Event[]> {
    if (date) {
      const startOfDay = new Date(date);
      startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(date);
      endOfDay.setHours(23, 59, 59, 999);

      return await db.select()
        .from(events)
        .where(
          and(
            gte(events.startTime, startOfDay),
            lt(events.startTime, endOfDay)
          )
        )
        .orderBy(events.startTime);
    }

    return await db.select()
      .from(events)
      .orderBy(events.startTime);
  }

  async getTodayEvents(): Promise<Event[]> {
    const today = new Date();
    return this.getEvents(today);
  }

  async createEvent(event: InsertEvent, createdById: string): Promise<Event> {
    const [newEvent] = await db
      .insert(events)
      .values({ ...event, createdById })
      .returning();
    return newEvent;
  }
}

export const storage = new DatabaseStorage();
