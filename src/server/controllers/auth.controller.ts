// src/server/controllers/auth.controller.ts
import { AuthService } from '@/server/services/AuthService';
import { NextResponse } from 'next/server';
import { z } from 'zod';

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});

export const login = async (body: any) => {
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
        return NextResponse.json(
            { error: 'Invalid payload', details: parsed.error.format() },
            { status: 400 }
        );
    }

    const { email, password } = parsed.data;

    try {
        const result = await AuthService.login(email, password);
        return NextResponse.json(result);
    } catch (e: any) {
        return NextResponse.json({ error: e.message ?? 'Login failed' }, { status: 401 });
    }
};
