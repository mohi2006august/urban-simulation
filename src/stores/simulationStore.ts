import { create } from 'zustand';
import { Scenario } from '@/types';

interface SimulationState {
  isPlaying: boolean;
  speed: number;
  currentTime: number;
  activeScenario: Scenario | null;
  togglePlay: () => void;
  setSpeed: (speed: number) => void;
  setTime: (time: number) => void;
  setActiveScenario: (scenario: Scenario) => void;
}

export const useSimulationStore = create<SimulationState>((set) => ({
  isPlaying: false,
  speed: 1,
  currentTime: 0,
  activeScenario: null,
  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
  setSpeed: (speed) => set({ speed }),
  setTime: (time) => set({ currentTime: time }),
  setActiveScenario: (scenario) => set({ activeScenario: scenario }),
}));
