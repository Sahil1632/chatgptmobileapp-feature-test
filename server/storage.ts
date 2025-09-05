import { type User, type InsertUser, type Message, type InsertMessage, type VoiceFeedback, type InsertVoiceFeedback } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getMessages(): Promise<Message[]>;
  createMessage(message: InsertMessage): Promise<Message>;
  
  createVoiceFeedback(feedback: InsertVoiceFeedback): Promise<VoiceFeedback>;
  getVoiceFeedback(): Promise<VoiceFeedback[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private messages: Map<string, Message>;
  private voiceFeedback: Map<string, VoiceFeedback>;

  constructor() {
    this.users = new Map();
    this.messages = new Map();
    this.voiceFeedback = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getMessages(): Promise<Message[]> {
    return Array.from(this.messages.values()).sort(
      (a, b) => new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime()
    );
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const id = randomUUID();
    const message: Message = {
      ...insertMessage,
      id,
      createdAt: new Date(),
    };
    this.messages.set(id, message);
    return message;
  }

  async createVoiceFeedback(insertFeedback: InsertVoiceFeedback): Promise<VoiceFeedback> {
    const id = randomUUID();
    const feedback: VoiceFeedback = {
      ...insertFeedback,
      id,
      createdAt: new Date(),
    };
    this.voiceFeedback.set(id, feedback);
    return feedback;
  }

  async getVoiceFeedback(): Promise<VoiceFeedback[]> {
    return Array.from(this.voiceFeedback.values());
  }
}

export const storage = new MemStorage();
