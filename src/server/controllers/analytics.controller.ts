// src/server/controllers/analytics.controller.ts
import { AnalyticsService } from '@/server/services/AnalyticsService';
import { NextResponse } from 'next/server';

export const getCurrentAnalytics = async () => {
    const data = await AnalyticsService.getCurrent();
    return data;
};
