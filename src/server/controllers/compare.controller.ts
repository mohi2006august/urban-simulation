// src/server/controllers/compare.controller.ts
import { ScenarioService } from '@/server/services/ScenarioService';
import { SimulationService } from '@/server/services/SimulationService';
import { NextResponse } from 'next/server';

/**
 * Takes two scenario IDs, runs them (or uses cached runs) and returns a diff.
 */
export const compareScenarios = async (leftId: string, rightId: string) => {
    const leftRun = await ScenarioService.run(leftId);
    const rightRun = await ScenarioService.run(rightId);

    // Very naive diff – just subtract numbers
    const diff = {
        modeShift: Object.fromEntries(
            Object.keys(leftRun.results.modeShift).map((k) => [
                k,
                (rightRun.results.modeShift[k] as number) -
                (leftRun.results.modeShift[k] as number),
            ])
        ),
        airQualityIndex:
            rightRun.results.airQualityIndex - leftRun.results.airQualityIndex,
        averageTravelTime:
            rightRun.results.averageTravelTime - leftRun.results.averageTravelTime,
        economicImpact: rightRun.results.economicImpact - leftRun.results.economicImpact,
    };

    return { leftRun, rightRun, diff };
};
