import { NextResponse } from 'next/server';
import { login } from '@/server/controllers/auth.controller';

export const POST = async (req: Request) => {
    try {
        const body = await req.json();
        return await login(body);
    } catch (err: any) {
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
};
