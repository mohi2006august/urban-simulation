// src/server/controllers/scenario.controller.ts
import { ScenarioService } from '@/server/services/ScenarioService';
import type { Scenario } from '@/server/models/Scenario';
import { NextResponse } from 'next/server';

export const listScenarios = async () => {
    const list = await ScenarioService.list();
    return list;
};

export const getScenario = async (id: string) => {
    const scenario = await ScenarioService.getById(id);
    if (!scenario) {
        return NextResponse.json({ error: 'Scenario not found' }, { status: 404 });
    }
    return scenario;
};

export const createScenario = async (payload: Partial<Scenario>) => {
    const newScenario = await ScenarioService.create(payload);
    return newScenario;
};

export const runScenario = async (id: string, options?: any) => {
    const runResult = await ScenarioService.run(id, options);
    return runResult;
};
