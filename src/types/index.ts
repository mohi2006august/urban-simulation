export type Scenario = {
  id: string;
  name: string;
  description: string;
  status: "active" | "draft" | "archived" | "simulating";
  createdAt: string;
  modifications: Modification[];
  metrics: ScenarioMetrics;
};

export type Modification = {
  id: string;
  type: "road_closure" | "bike_lane" | "transit_route" | "parking_zone";
  coordinates: [number, number][]; // Line string or polygon
  activeTimeStart?: string;
  activeTimeEnd?: string;
  details?: Record<string, any>;
};

export type ScenarioMetrics = {
  trafficEfficiency: number; // 0-100
  pedestrianFlow: number; // 0-100
  airQualityIndex: number; // e.g. 45
  economicImpact: number; // % change
  citizenSatisfaction: number; // 0-100
};

export type Agent = {
  id: string;
  name: string;
  age: number;
  income: "low" | "medium" | "high";
  homeCoordinates: [number, number];
  workCoordinates: [number, number];
  primaryMode: "car" | "transit" | "bike" | "walk";
  sensitivity: {
    price: number; // 0-100
    time: number; // 0-100
    environment: number; // 0-100
  };
};

export type AgentDecision = {
  id: string;
  agentId: string;
  scenarioId: string;
  timestamp: string;
  action: string;
  reasoning: string;
  previousMode?: string;
  newMode?: string;
};
