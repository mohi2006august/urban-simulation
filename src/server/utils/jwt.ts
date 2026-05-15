// src/server/utils/jwt.ts
import jwt from 'jsonwebtoken';

export const signJwt = (payload: object, secret: string, expiresIn: string | number) => {
    return new Promise<string>((resolve, reject) => {
        jwt.sign(payload, secret, { expiresIn }, (err, token) => {
            if (err || !token) reject(err);
            else resolve(token);
        });
    });
};

export const verifyJwt = (token: string, secret: string) => {
    return new Promise<any>((resolve, reject) => {
        jwt.verify(token, secret, (err, decoded) => {
            if (err) reject(err);
            else resolve(decoded);
        });
    });
};
