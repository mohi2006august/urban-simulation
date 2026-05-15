// src/server/services/AgentService.ts
import { AgentRepository } from '@/server/repositories/AgentRepository';
import type { Agent } from '@/server/models/Agent';

export const AgentService = {
    async getAll(): Promise<Agent[]> {
        return AgentRepository.list();
    },

    async getById(id: string): Promise<Agent | undefined> {
        return AgentRepository.findById(id);
    },

    async create(payload: Partial<Agent>): Promise<Agent> {
        return AgentRepository.create(payload);
    },

    // Additional business rules (e.g., filter by age, compute decision‑log) can live here
};
