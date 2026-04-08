import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { AppError } from '@costia/utils';
import { env } from '../config/env';

interface TokenPayload {
  userId: string;
  email: string;
  region: string;
  name?: string;
}

function extractBearerToken(req: Request): string | null {
  const value = req.headers.authorization;
  if (!value || !value.startsWith('Bearer ')) {
    return null;
  }

  return value.slice('Bearer '.length);
}

export function authenticateJWT(req: Request, _res: Response, next: NextFunction): void {
  const token = extractBearerToken(req);

  if (!token) {
    next(new AppError(401, 'UNAUTHORIZED', 'Token lipsa sau invalid.'));
    return;
  }

  try {
    const payload = jwt.verify(token, env.JWT_SECRET) as TokenPayload;
    req.user = payload;
    next();
  } catch {
    next(new AppError(401, 'UNAUTHORIZED', 'Token lipsa sau invalid.'));
  }
}

export function optionalJWT(req: Request, _res: Response, next: NextFunction): void {
  const token = extractBearerToken(req);

  if (!token) {
    next();
    return;
  }

  try {
    const payload = jwt.verify(token, env.JWT_SECRET) as TokenPayload;
    req.user = payload;
  } catch {
    req.user = undefined;
  }

  next();
}
