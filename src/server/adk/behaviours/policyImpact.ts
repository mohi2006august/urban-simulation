import { EnvironmentState } from '../types/adk';
import type { Scenario } from '@/server/models/Scenario';

export function parseScenarioToEnv(scenario: Scenario): EnvironmentState {
  const env: EnvironmentState = {
    closedRoads: [],
    restrictedZones: [],
    trafficMultipliers: {}
  };

  scenario.actions.forEach(action => {
    if (action.type === 'road-closure') {
      env.closedRoads.push(action.targetId);
    } else if (action.type === 'zonal-restriction') {
      env.restrictedZones.push(action.targetId);
    } else if (action.type === 'lane-reconfiguration') {
      env.trafficMultipliers[action.targetId] = 1.5; // Simulate better flow
    }
  });

  return env;
}
