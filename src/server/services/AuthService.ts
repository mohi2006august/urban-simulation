// src/server/services/AuthService.ts
import { UserRepository } from '@/server/repositories/UserRepository';
import { compare, hash } from '@/server/utils/hash';
import { signJwt } from '@/server/utils/jwt';
import type { User } from '@/server/models/User';
import { config } from '@/server/config/index';
import { logger } from '@/server/utils/logger';

export const AuthService = {
    async login(email: string, password: string) {
        const user = await UserRepository.findByEmail(email);
        if (!user) {
            logger.warn('Login failed – unknown email', { email });
            throw new Error('InvalidCredentials');
        }

        const passwordMatches = await compare(password, user.passwordHash);
        if (!passwordMatches) {
            logger.warn('Login failed – bad password', { email });
            throw new Error('InvalidCredentials');
        }

        const token = await signJwt(
            { sub: user.id, role: user.role, email: user.email },
            config.jwtSecret,
            config.jwtExpiresIn
        );

        return { token, user: { id: user.id, name: user.name, email: user.email, role: user.role } };
    },

    // register, password‑reset, token‑refresh can be added later
};
