// src/server/services/SimulationService.ts
import type { Scenario } from '@/server/models/Scenario';
import type { SimulationRun } from '@/server/models/SimulationRun';
import { v4 as uuidv4 } from 'uuid';
import { logger } from '@/server/utils/logger';
import { ADKEngine } from '@/server/adk/ADKEngine';

export const SimulationService = {
    /**
     * Executes a scenario and returns a synthetic run result.
     * In a real implementation you could spawn a worker, call a Python service, etc.
     */
    async execute(
        scenario: Scenario,
        options?: any
    ): Promise<SimulationRun> {
        const runId = uuidv4();
        const startedAt = new Date().toISOString();

        logger.info('Simulation started', { runId, scenarioId: scenario.id });

        // -------------------------------------------------
        // 👉 Using ADK Engine to evaluate intelligent agent impact
        // -------------------------------------------------
        const engine = new ADKEngine(scenario, 5000); // simulate 5k agents
        const engineResults = engine.runTick();

        const syntheticResults = {
            modeShift: {
                car: -Math.abs(engineResults.modeShift.metro + engineResults.modeShift.bus),
                bus: engineResults.modeShift.bus,
                metro: engineResults.modeShift.metro,
                walk: engineResults.agentsAffected * 0.1,
            },
            airQualityIndex: engineResults.airQualityIndex,
            averageTravelTime: engineResults.averageTravelTime,
            economicImpact: engineResults.economicImpact,
        };

        // Simulate a short async delay (so the UI sees a loading spinner)
        await new Promise((res) => setTimeout(res, 500));

        const finishedAt = new Date().toISOString();

        const run: SimulationRun = {
            id: runId,
            scenarioId: scenario.id,
            startedAt,
            finishedAt,
            status: 'completed',
            results: syntheticResults,
        };

        logger.info('Simulation completed', { runId, duration: new Date(finishedAt).getTime() - new Date(startedAt).getTime() });

        // You could persist the run in DB here.
        return run;
    },
};
