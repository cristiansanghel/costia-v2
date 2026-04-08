import type { NextFunction, Request, Response } from 'express';
import type { ZodSchema } from 'zod';
import { AppError } from '@costia/utils';

type ValidationTarget = 'body' | 'query' | 'params';

export function validate<T>(schema: ZodSchema<T>, target: ValidationTarget = 'body') {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req[target]);

    if (!result.success) {
      next(new AppError(400, 'VALIDATION_ERROR', result.error.issues[0]?.message ?? 'Date invalide'));
      return;
    }

    req[target] = result.data as Request[ValidationTarget];
    next();
  };
}
