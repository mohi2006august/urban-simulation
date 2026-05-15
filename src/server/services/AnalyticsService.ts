// src/server/services/AnalyticsService.ts
import { AnalyticsRepository } from '@/server/repositories/AnalyticsRepository';

export const AnalyticsService = {
    async getCurrent() {
        return AnalyticsRepository.getCurrent();
    },

    // Future: calculate deltas between two runs, generate PDF reports, etc.
};
