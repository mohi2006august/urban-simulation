// src/server/models/User.ts
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'planner' | 'viewer';
  passwordHash: string; // stored hashed
}
