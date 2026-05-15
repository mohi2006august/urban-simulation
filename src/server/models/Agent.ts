// src/server/models/Agent.ts
export interface Agent {
    id: string;
    name: string;
    age: number;
    gender: 'male' | 'female' | 'other';
    occupation: string;
    homeLocation: string;
    workLocation: string;
    modePreference: 'car' | 'bus' | 'metro' | 'walk' | 'bike';
    sensitivity: {
        cost: number;   // 0‑1
        time: number;   // 0‑1
        airQuality: number; // 0‑1
    };
}
