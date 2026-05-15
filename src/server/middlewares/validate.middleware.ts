// src/server/middlewares/validate.middleware.ts
import { z } from 'zod';
import { NextResponse } from 'next/server';

export const validate = (schema: z.ZodSchema<any>) => async (req: Request) => {
    const body = await req.json();
    const result = schema.safeParse(body);
    if (!result.success) {
        return NextResponse.json(
            { error: 'Validation failed', details: result.error.format() },
            { status: 400 }
        );
    }
    // Return the parsed data for the controller to use
    return result.data;
};
