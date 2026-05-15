import { AgentState, EnvironmentState } from '../types/adk';

export function evaluateCommute(agent: AgentState, env: EnvironmentState): Partial<AgentState> {
  const usesClosedRoad = agent.route.some(r => env.closedRoads.includes(r));
  
  if (usesClosedRoad) {
    if (agent.tolerance.time < 50) {
      // Impatient agent switches mode to Metro if possible
      return { currentMode: "metro" };
    }
    // Very patient agents might just stay in car or walk
    return { currentMode: "walk" };
  }
  
  return {}; // No change
}
