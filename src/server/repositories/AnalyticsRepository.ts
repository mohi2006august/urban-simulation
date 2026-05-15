// src/server/repositories/AnalyticsRepository.ts
import { DB } from '@/server/config/db';

export const AnalyticsRepository = {
    async getCurrent() {
        return DB.getAnalytics();
    },

    // In a real system you could store historic snapshots, etc.
};
