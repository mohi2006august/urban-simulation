// src/server/config/db.ts
// Temporarily disabled PrismaClient to prevent module resolution errors if `npx prisma generate` hasn't run
// import { PrismaClient } from '@prisma/client';
import { config } from './index';
import mockAgents from '@/server/db/mock/agents.json';
import mockScenarios from '@/server/db/mock/scenarios.json';
import mockAnalytics from '@/server/db/mock/analytics.json';

export const prisma: any = null; // config.env === 'production' ? new PrismaClient() : null;

// Helper that abstracts “use mock JSON OR Prisma”
export const DB = {
    // ---------- AGENTS ----------
    async getAgentById(id: string) {
        if (prisma) {
            return prisma.agent.findUnique({ where: { id } });
        }
        return mockAgents.find((a) => a.id === id);
    },

    async listAgents() {
        if (prisma) return prisma.agent.findMany();
        return mockAgents;
    },

    // ---------- SCENARIOS ----------
    async getScenarioById(id: string) {
        if (prisma) {
            return prisma.scenario.findUnique({ where: { id } });
        }
        return mockScenarios.find((s) => s.id === id);
    },

    async listScenarios() {
        if (prisma) return prisma.scenario.findMany();
        return mockScenarios;
    },

    // ---------- ANALYTICS ----------
    async getAnalytics() {
        if (prisma) {
            // Example placeholder – replace with real aggregation query
            return prisma.analytics.findMany();
        }
        return mockAnalytics;
    },

    // Add more DB helpers as you grow (users, simulation runs, etc.)
};
