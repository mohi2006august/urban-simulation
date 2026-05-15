// src/server/models/Scenario.ts
export type ActionType = 'road-closure' | 'new-transit' | 'ped-zone';

export interface ScenarioAction {
  type: ActionType;
  targetId: string;
  payload: Record<string, any>;
}

export interface Scenario {
  id: string;
  name: string;
  description: string;
  createdAt: string; // ISO
  updatedAt: string; // ISO
  actions?: ScenarioAction[];
}
