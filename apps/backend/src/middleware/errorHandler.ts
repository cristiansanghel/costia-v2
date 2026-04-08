import type { NextFunction, Request, Response } from 'express';
import { AppError } from '@costia/utils';

export function errorHandler(error: unknown, _req: Request, res: Response, _next: NextFunction): void {
  if (error instanceof AppError) {
    const message =
      error.code === 'INVOICE_CREDIT'
        ? 'Aceasta este o factura de regularizare. Nu se poate efectua analiza pe o factura negativa.'
        : error.message;

    res.status(error.statusCode).json({
      success: false,
      code: error.code,
      message
    });
    return;
  }

  res.status(500).json({
    success: false,
    code: 'INTERNAL_ERROR',
    message: 'A aparut o eroare interna.'
  });
}
