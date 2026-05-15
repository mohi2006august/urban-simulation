// src/server/controllers/agent.controller.ts
import { AgentService } from '@/server/services/AgentService';
import type { Agent } from '@/server/models/Agent';
import { NextResponse } from 'next/server';

export const getAgents = async () => {
    const agents = await AgentService.getAll();
    return agents;
};

export const getAgentById = async (id: string) => {
    const agent = await AgentService.getById(id);
    if (!agent) {
        return NextResponse.json({ error: 'Agent not found' }, { status: 404 });
    }
    return agent;
};

export const createAgent = async (payload: Partial<Agent>) => {
    const newAgent = await AgentService.create(payload);
    return newAgent;
};
