import { NextResponse } from 'next/server';
import { getCurrentAnalytics } from '@/server/controllers/analytics.controller';
import { errorHandler } from '@/server/middlewares/error.middleware';

export const GET = errorHandler(async () => {
    const data = await getCurrentAnalytics();
    return NextResponse.json(data);
});
