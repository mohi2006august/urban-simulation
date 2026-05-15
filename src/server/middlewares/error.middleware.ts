// src/server/middlewares/error.middleware.ts
import { NextResponse } from 'next/server';

export const errorHandler = (fn: Function) => async (...args: any[]) => {
    try {
        return await fn(...args);
    } catch (err: any) {
        console.error(err);
        return NextResponse.json(
            { error: err.message ?? 'Internal server error' },
            { status: err.status ?? 500 }
        );
    }
};
