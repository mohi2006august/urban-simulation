// src/server/config/index.ts
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({
    path: path.resolve(process.cwd(), '.env.local'),
});

export const config = {
    env: process.env.NODE_ENV ?? 'development',
    port: Number(process.env.PORT) ?? 3000,
    jwtSecret: process.env.JWT_SECRET ?? 'changeme-please',
    jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '7d',
    // Add any other env vars you need (e.g., AI service URL, DB connection string)
};
