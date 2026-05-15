import { Scenario } from "@/types";

export const mockScenarios: Scenario[] = [
  {
    id: "HYD-SC-001",
    name: "Tank Bund Pedestrian Promenade",
    description: "Close Tank Bund Road to vehicle traffic on weekends 6AM–10PM. Create a pedestrian-only promenade along Hussain Sagar.",
    status: "active",
    createdAt: "2026-04-10T08:00:00Z",
    modifications: [
      {
        id: "mod-001",
        type: "road_closure",
        coordinates: [[78.4647, 17.4239], [78.4700, 17.4239]],
        activeTimeStart: "06:00",
        activeTimeEnd: "22:00",
        details: { road: "Tank Bund Road", zone: "Hussain Sagar" }
      }
    ],
    metrics: {
      trafficEfficiency: 78,
      pedestrianFlow: 97,
      airQualityIndex: 28,
      economicImpact: +8.2,
      citizenSatisfaction: 91
    }
  },
  {
    id: "HYD-SC-002",
    name: "HITEC City–Gachibowli Bike Lane",
    description: "Add 8km protected bike lane connecting HITEC City software hub to Gachibowli Financial District along Mindspace Road.",
    status: "simulating",
    createdAt: "2026-04-12T10:30:00Z",
    modifications: [
      {
        id: "mod-002",
        type: "bike_lane",
        coordinates: [[78.3606, 17.4246], [78.3772, 17.4350]],
        details: { road: "Mindspace Road", length: "8km" }
      }
    ],
    metrics: {
      trafficEfficiency: 74,
      pedestrianFlow: 82,
      airQualityIndex: 24,
      economicImpact: +2.4,
      citizenSatisfaction: 80
    }
  },
  {
    id: "HYD-SC-003",
    name: "ORR Congestion Pricing (Peak Hours)",
    description: "Implement dynamic toll pricing of ₹150–300 on Outer Ring Road during peak hours (8AM–10AM, 5PM–8PM) to decongest ORR.",
    status: "draft",
    createdAt: "2026-04-15T14:20:00Z",
    modifications: [],
    metrics: {
      trafficEfficiency: 89,
      pedestrianFlow: 71,
      airQualityIndex: 20,
      economicImpact: -1.8,
      citizenSatisfaction: 42
    }
  },
  {
    id: "HYD-SC-004",
    name: "Old City Narrow Lane Redesign",
    description: "Redesign Laad Bazaar and Charminar lanes as one-way + pedestrian priority corridors to improve Old City mobility.",
    status: "archived",
    createdAt: "2026-03-28T09:00:00Z",
    modifications: [
      {
        id: "mod-004",
        type: "road_closure",
        coordinates: [[78.4742, 17.3616], [78.4700, 17.3560]],
        details: { road: "Laad Bazaar Road", zone: "Old City" }
      }
    ],
    metrics: {
      trafficEfficiency: 65,
      pedestrianFlow: 94,
      airQualityIndex: 35,
      economicImpact: +12.1,
      citizenSatisfaction: 88
    }
  },
  {
    id: "HYD-SC-005",
    name: "Metro Feeder Bus Network Expansion",
    description: "Add 22 new TSRTC feeder bus routes connecting metro stations to residential areas in Kukatpally, Miyapur, and Uppal.",
    status: "active",
    createdAt: "2026-04-05T11:00:00Z",
    modifications: [
      {
        id: "mod-005",
        type: "transit_route",
        coordinates: [[78.3948, 17.4501], [78.3772, 17.4350], [78.4400, 17.4350]],
        details: { operator: "TSRTC", routes: 22 }
      }
    ],
    metrics: {
      trafficEfficiency: 85,
      pedestrianFlow: 88,
      airQualityIndex: 22,
      economicImpact: +5.6,
      citizenSatisfaction: 87
    }
  }
];

export const mockDecisions = [
  {
    id: "dec-001",
    agentId: "HYD-AG-001",
    scenarioId: "HYD-SC-001",
    timestamp: "2026-04-16T09:12:00Z",
    action: "Mode shift: Car → Metro",
    reasoning: "Tank Bund Road closure increased Venkata's commute by 18 min via road. Metro Line 1 offers faster commute to HITEC City. Price-sensitivity score (65) acceptable for ₹35 ticket.",
    previousMode: "car",
    newMode: "transit"
  },
  {
    id: "dec-002",
    agentId: "HYD-AG-003",
    scenarioId: "HYD-SC-002",
    timestamp: "2026-04-16T10:22:00Z",
    action: "Route change: Alternate road via Abids",
    reasoning: "Mohammed prefers walking. New pedestrian signals at Charminar improved safety score. Chose longer but safer route through Abids to reduce risk tolerance threshold breach.",
    previousMode: "walk",
    newMode: "walk"
  },
  {
    id: "dec-003",
    agentId: "HYD-AG-009",
    scenarioId: "HYD-SC-002",
    timestamp: "2026-04-16T08:47:00Z",
    action: "Mode shift: Car → Bike",
    reasoning: "Divya's environment sensitivity (95/100) aligns strongly with new protected bike lane on Mindspace Road. 4 km saved per day, ₹800/month fuel saving. Adopted immediately.",
    previousMode: "car",
    newMode: "bike"
  }
];
