import { parseScenarioToEnv, evaluateCommute } from './behaviours';
import { AgentState } from './types/adk';
import type { Scenario } from '@/server/models/Scenario';
import { logger } from '@/server/utils/logger';

// -------------------------------------------------------------------
// Google ADK Orchestrator-Specialist Architecture Pattern
// The Orchestrator connects all specialized agents into one single pipeline.
// -------------------------------------------------------------------

class SpecialistAgent {
  constructor(public type: "commuter" | "freight" | "official", private evaluationHeuristic: Function) {}
  
  public evaluate(agentContext: AgentState, envContext: any): Partial<AgentState> {
    return this.evaluationHeuristic(agentContext, envContext);
  }
}

export class ADKEngine {
  private scenario: Scenario;
  private agents: AgentState[];
  private orchestrationPipeline: Record<string, SpecialistAgent>;

  constructor(scenario: Scenario, agentsCount: number = 100) {
    this.scenario = scenario;
    this.agents = this.generateMockAgents(agentsCount);
    
    // Connect all the specialized agents into ONE unified Orchestrator Engine pipeline
    this.orchestrationPipeline = {
      commuter: new SpecialistAgent("commuter", evaluateCommute),
      freight: new SpecialistAgent("freight", (a: AgentState, e: any) => ({})), // Freight bypasses standard commute rules
      official: new SpecialistAgent("official", (a: AgentState, e: any) => ({ currentMode: "car" })) // Officials stick to cars
    };
  }

  private generateMockAgents(count: number): AgentState[] {
    const modes: AgentState['currentMode'][] = ["car", "bus", "metro", "walk", "bike"];
    const types: AgentState['type'][] = ["commuter", "commuter", "commuter", "freight", "official"];
    
    return Array.from({ length: count }).map((_, i) => ({
      id: `agent-${i}`,
      type: types[Math.floor(Math.random() * types.length)],
      currentMode: modes[Math.floor(Math.random() * modes.length)],
      route: ["Tank Bund Rd", "Hitech City Main Rd", "Old City Core"], 
      tolerance: { time: Math.random() * 100, cost: Math.random() * 100, comfort: Math.random() * 100 }
    }));
  }

  public runTick(): any {
    logger.info('ADK Orchestrator: processing connected multi-agent tick...', { scenarioId: this.scenario.id });
    
    // 1. Map Rules to Environment constraints
    const env = parseScenarioToEnv(this.scenario);
    
    // 2. Orchestrator connects all agent evaluations into one flow
    let shiftedModes = 0;
    this.agents.forEach(agent => {
      const specialist = this.orchestrationPipeline[agent.type];
      if (specialist) {
         const effect = specialist.evaluate(agent, env);
         if (effect.currentMode && effect.currentMode !== agent.currentMode) {
           agent.currentMode = effect.currentMode;
           shiftedModes++;
         }
      }
    });

    // 3. Aggregate heuristic macroscopic results from micro-agents
    const trafficEfficiency = env.trafficMultipliers["Hitech City Main Rd"] ? 88 : 75 - (env.closedRoads.length * 5);
    const aqi = 60 - (shiftedModes * 0.1) + (env.restrictedZones.includes("Old City Core") ? -15 : 0);

    return {
      modeShift: {
        metro: shiftedModes * 0.5,
        bus: shiftedModes * 0.2,
      },
      airQualityIndex: Math.max(10, aqi),
      averageTravelTime: 18 + (env.closedRoads.length * 2),
      economicImpact: shiftedModes > 10 ? 5.2 : 1.1,
      agentsAffected: shiftedModes
    };
  }
}
