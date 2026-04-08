import type { NextFunction, Request, Response } from 'express';
import type { ZodSchema } from 'zod';
type ValidationTarget = 'body' | 'query' | 'params';
export declare function validate<T>(schema: ZodSchema<T>, target?: ValidationTarget): (req: Request, _res: Response, next: NextFunction) => void;
export {};
//# sourceMappingURL=validate.d.ts.map