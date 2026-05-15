import { NextResponse } from 'next/server';
import { runScenario } from '@/server/controllers/scenario.controller';
import { errorHandler } from '@/server/middlewares/error.middleware';

export const POST = errorHandler(async (req: Request, props: { params: Promise<{ id: string }> }) => {
    const params = await props.params;
    const body = await req.json().catch(() => ({}));
    const data = await runScenario(params.id, body);
    return NextResponse.json(data);
});
