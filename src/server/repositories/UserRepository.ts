// src/server/repositories/UserRepository.ts
import type { User } from '@/server/models/User';
import { DB } from '@/server/config/db';
import { v4 as uuidv4 } from 'uuid';

export const UserRepository = {
    async findByEmail(email: string): Promise<User | undefined> {
        if (DB.prisma) {
            return DB.prisma.user.findUnique({ where: { email } });
        }
        const mockUsers = require('@/server/db/mock/users.json');
        return mockUsers.find((u: User) => u.email === email);
    },

    async create(user: Omit<User, 'id'>): Promise<User> {
        const newUser: User = { id: uuidv4(), ...user };
        if (DB.prisma) {
            await DB.prisma.user.create({ data: newUser as any });
        } else {
            const mockUsers = require('@/server/db/mock/users.json');
            mockUsers.push(newUser);
        }
        return newUser;
    },

    // add findById, updatePassword, etc. as needed
};
