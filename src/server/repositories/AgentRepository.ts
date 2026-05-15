// src/server/repositories/AgentRepository.ts
import type { Agent } from '@/server/models/Agent';
import { DB } from '@/server/config/db';
import { v4 as uuidv4 } from 'uuid';

export const AgentRepository = {
    async findById(id: string): Promise<Agent | undefined> {
        return DB.getAgentById(id);
    },

    async list(): Promise<Agent[]> {
        return DB.listAgents();
    },

    async create(data: Partial<Agent>): Promise<Agent> {
        const newAgent: Agent = {
            id: uuidv4(),
            name: data.name ?? 'Unnamed Agent',
            age: data.age ?? 30,
            gender: data.gender ?? 'other',
            occupation: data.occupation ?? '',
            homeLocation: data.homeLocation ?? '',
            workLocation: data.workLocation ?? '',
            modePreference: data.modePreference ?? 'car',
            sensitivity: data.sensitivity ?? {
                cost: 0.5,
                time: 0.5,
                airQuality: 0.5,
            },
        };

        // In mock mode we just push to the array (persisted only in memory)
        // In real mode you'd call prisma.agent.create()
        if (!DB.prisma) {
            const mockAgents = require('@/server/db/mock/agents.json');
            mockAgents.push(newAgent);
        } else {
            await DB.prisma?.agent.create({ data: newAgent as any });
        }

        return newAgent;
    },

    // add update / delete as needed
};
