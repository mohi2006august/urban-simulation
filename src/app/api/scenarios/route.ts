import { NextResponse } from 'next/server';
import { listScenarios, createScenario } from '@/server/controllers/scenario.controller';
import { errorHandler } from '@/server/middlewares/error.middleware';

export const GET = errorHandler(async () => {
    const data = await listScenarios();
    return NextResponse.json(data);
});

export const POST = errorHandler(async (req: Request) => {
    const body = await req.json();
    const data = await createScenario(body);
    return NextResponse.json(data, { status: 201 });
});
