// src/server/models/SimulationRun.ts
import type { Scenario } from './Scenario';

export interface SimulationRun {
    id: string;
    scenarioId: string;
    startedAt: string;
    finishedAt?: string;
    results: Record<string, any>; // flexible – could be heatmap data, KPI deltas, etc.
    status: 'pending' | 'running' | 'completed' | 'failed';
    scenario?: Scenario; // optional embed for convenience
}
