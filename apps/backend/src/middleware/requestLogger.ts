import type { NextFunction, Request, Response } from 'express';

function color(statusCode: number): string {
  if (statusCode >= 500) {
    return '\x1b[31m';
  }
  if (statusCode >= 400) {
    return '\x1b[33m';
  }
  if (statusCode >= 300) {
    return '\x1b[36m';
  }
  return '\x1b[32m';
}

export function requestLogger(req: Request, res: Response, next: NextFunction): void {
  const started = Date.now();
  res.on('finish', () => {
    const took = Date.now() - started;
    const statusColor = color(res.statusCode);
    console.log(`${statusColor}${req.method} ${req.originalUrl} ${res.statusCode}\x1b[0m ${took}ms`);
  });
  next();
}
