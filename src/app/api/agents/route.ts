import { NextResponse } from 'next/server';
import { getAgents, createAgent } from '@/server/controllers/agent.controller';
import { errorHandler } from '@/server/middlewares/error.middleware';

export const GET = errorHandler(async () => {
    const data = await getAgents();
    return NextResponse.json(data);
});

export const POST = errorHandler(async (req: Request) => {
    const body = await req.json();
    const data = await createAgent(body);
    return NextResponse.json(data, { status: 201 });
});
