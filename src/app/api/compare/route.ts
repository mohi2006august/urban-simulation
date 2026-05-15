import { NextResponse } from 'next/server';
import { compareScenarios } from '@/server/controllers/compare.controller';
import { errorHandler } from '@/server/middlewares/error.middleware';

export const POST = errorHandler(async (req: Request) => {
    const body = await req.json();
    const { leftId, rightId } = body;
    if (!leftId || !rightId) {
        return NextResponse.json({ error: 'Missing leftId or rightId' }, { status: 400 });
    }
    const data = await compareScenarios(leftId, rightId);
    return NextResponse.json(data);
});
