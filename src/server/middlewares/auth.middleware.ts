// src/server/middlewares/auth.middleware.ts
import { NextResponse } from 'next/server';
import { verifyJwt } from '@/server/utils/jwt';
import { config } from '@/server/config/index';

export const authMiddleware = async (req: Request) => {
    const authHeader = req.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
        return NextResponse.json({ error: 'Missing Authorization header' }, { status: 401 });
    }

    const token = authHeader.split(' ')[1];
    try {
        const payload = await verifyJwt(token, config.jwtSecret);
        // Attach user data to the request for downstream use
        // Next.js Request objects are immutable, so we return the payload
        return payload;
    } catch (err) {
        return NextResponse.json({ error: 'Invalid token' }, { status: 403 });
    }
};
