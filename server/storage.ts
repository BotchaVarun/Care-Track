import { type Patient, type MedicalRecord } from "@shared/schema";

export interface IStorage {
  // We can leave this empty or minimal since we use Firebase on client
  // But we define it to satisfy the project structure
  getStatus(): Promise<{ status: string }>;
}

export class MemStorage implements IStorage {
  async getStatus(): Promise<{ status: string }> {
    return { status: 'ok' };
  }
}

export const storage = new MemStorage();
