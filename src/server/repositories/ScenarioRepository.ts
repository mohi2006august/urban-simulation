// src/server/repositories/ScenarioRepository.ts
import type { Scenario } from '@/server/models/Scenario';
import { DB } from '@/server/config/db';
import { v4 as uuidv4 } from 'uuid';

export const ScenarioRepository = {
    async findById(id: string): Promise<Scenario | undefined> {
        return DB.getScenarioById(id);
    },

    async list(): Promise<Scenario[]> {
        return DB.listScenarios();
    },

    async create(payload: Partial<Scenario>): Promise<Scenario> {
        const now = new Date().toISOString();
        const newScenario: Scenario = {
            id: uuidv4(),
            name: payload.name ?? 'Untitled Scenario',
            description: payload.description ?? '',
            createdAt: now,
            updatedAt: now,
            actions: payload.actions ?? [],
        };

        if (!DB.prisma) {
            const mockScenarios = require('@/server/db/mock/scenarios.json');
            mockScenarios.push(newScenario);
        } else {
            await DB.prisma?.scenario.create({ data: newScenario as any });
        }

        return newScenario;
    },

    async update(id: string, updates: Partial<Scenario>): Promise<Scenario | null> {
        if (DB.prisma) {
            const updated = await DB.prisma.scenario.update({
                where: { id },
                data: updates as any,
            });
            return updated as Scenario;
        }

        // Mock mode – simple in‑memory mutation
        const mockScenarios = require('@/server/db/mock/scenarios.json');
        const idx = mockScenarios.findIndex((s) => s.id === id);
        if (idx === -1) return null;
        const existing = mockScenarios[idx];
        mockScenarios[idx] = { ...existing, ...updates, updatedAt: new Date().toISOString() };
        return mockScenarios[idx];
    },

    // delete() could be added similarly
};
