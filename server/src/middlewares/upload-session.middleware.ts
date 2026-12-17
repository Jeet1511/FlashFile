import { createHash } from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';

declare global {
    namespace Express {
        interface Request {
            uploadSessionHash?: string;
        }
    }
}

export function uploadSessionMiddleware(req: Request, _res: Response, next: NextFunction): void {
    const session = req.get('X-Mask-Bee-Session');
    if (session && /^[0-9a-f]{64}$/.test(session)) {
        req.uploadSessionHash = createHash('sha256').update('mask-bee-session:').update(session).digest('hex');
    }
    next();
}
