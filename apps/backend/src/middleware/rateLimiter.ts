import type { NextFunction, Request, Response } from 'express';
import { AppError } from '@costia/utils';

const WINDOW_MS = 15 * 60 * 1000;
const LIMIT = 200;
const requests = new Map<string, { count: number; start: number }>();

export function rateLimiter(req: Request, _res: Response, next: NextFunction): void {
  const key = req.ip ?? 'unknown';
  const now = Date.now();
  const entry = requests.get(key);

  if (!entry || now - entry.start > WINDOW_MS) {
    requests.set(key, { count: 1, start: now });
    next();
    return;
  }

  if (entry.count >= LIMIT) {
    next(new AppError(429, 'RATE_LIMIT', 'Prea multe cereri. Incearca din nou mai tarziu.'));
    return;
  }

  entry.count += 1;
  requests.set(key, entry);
  next();
}
