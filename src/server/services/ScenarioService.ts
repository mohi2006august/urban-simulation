// src/server/services/ScenarioService.ts
import { ScenarioRepository } from '@/server/repositories/ScenarioRepository';
import type { Scenario } from '@/server/models/Scenario';
import { SimulationService } from '@/server/services/SimulationService';

export const ScenarioService = {
    async list(): Promise<Scenario[]> {
        return ScenarioRepository.list();
    },

    async getById(id: string): Promise<Scenario | undefined> {
        return ScenarioRepository.findById(id);
    },

    async create(payload: Partial<Scenario>): Promise<Scenario> {
        return ScenarioRepository.create(payload);
    },

    async run(id: string, options?: any) {
        const scenario = await ScenarioRepository.findById(id);
        if (!scenario) throw new Error('ScenarioNotFound');

        // <-- core business: feed the scenario into the simulation engine
        const runResult = await SimulationService.execute(scenario, options);
        return runResult;
    },
};
