import { Router } from 'express';
import type { PricingPlan } from '@costia/types';

const plans: PricingPlan[] = [
  { id: 'free', name: 'Free', price_ron: 0, features: ['Analiza instant', 'Comparatie piata'], cta: 'Incepe gratuit' },
  { id: 'pro', name: 'Pro', price_ron: 99, features: ['Suport prioritar', 'Raport extins', 'Recomandari personalizate'], cta: 'Alege Pro' },
  { id: 'enterprise', name: 'Enterprise', price_ron: 499, features: ['Manager dedicat', 'Flux personalizat', 'Automatizari avansate'], cta: 'Contacteaza-ne' }
];

export const pricingRouter = Router();

pricingRouter.get('/', (_req, res) => {
  res.json(plans);
});
