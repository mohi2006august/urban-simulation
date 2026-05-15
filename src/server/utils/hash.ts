// src/server/utils/hash.ts
import bcrypt from 'bcryptjs';

export const hash = (plain: string) => bcrypt.hash(plain, 10);
export const compare = (plain: string, hash: string) => bcrypt.compare(plain, hash);
