import { Request } from 'express';

declare module 'express' {
  interface Request {
    user?: {
      role?: string;
      [key: string]: any;
    };
  }
}
