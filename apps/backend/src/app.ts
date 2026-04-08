import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import { env } from './config/env';
import { authenticateJWT } from './middleware/authenticate';
import { errorHandler } from './middleware/errorHandler';
import { rateLimiter } from './middleware/rateLimiter';
import { requestLogger } from './middleware/requestLogger';
import { analysisRouter } from './modules/analysis/routes';
import { authRouter } from './modules/auth/routes';
import { invoicesRouter } from './modules/invoices/routes';
import { leadsRouter } from './modules/leads/routes';
import { offersRouter } from './modules/offers/routes';
import { pricingRouter } from './modules/pricing/routes';
import { usersRouter } from './modules/users/routes';
import { updateSupplierPrices } from './services/supplierService';

export const app = express();

app.use(cors({ 
  origin: ['http://localhost:5173', 'http://localhost:5175', 'http://frontend:5173'],
  credentials: true 
}));
app.use(cookieParser());
app.use(express.json({ limit: '10mb' }));
app.use(requestLogger);
app.use(rateLimiter);

app.use('/api/auth', authRouter);
app.use('/api/leads', leadsRouter);
app.use('/api/pricing', pricingRouter);
app.use('/api/analysis', analysisRouter);

app.use('/api/invoices', authenticateJWT, invoicesRouter);
app.use('/api/offers', authenticateJWT, offersRouter);
app.use('/api/users', authenticateJWT, usersRouter);

app.post('/internal/suppliers/update', async (_req, res, next) => {
  try {
    await updateSupplierPrices();
    res.json({ success: true });
  } catch (error) {
    next(error);
  }
});

app.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    version: '2.0.0',
    timestamp: new Date().toISOString()
  });
});

app.use(errorHandler);

if (process.env.NODE_ENV !== 'test') {
  app.listen(env.PORT, env.HOST, () => {
    console.log(`COSTIA v2 backend running on ${env.HOST}:${env.PORT}`);
  });
}
