import { Router } from 'express';
import { OfferQuerySchema } from '@costia/types';
import { validate } from '../../middleware/validate';
import { getBestOffers } from '../../services/priceEngine';

export const offersRouter = Router();

offersRouter.get('/', validate(OfferQuerySchema, 'query'), async (req, res, next) => {
  try {
    const { energy_type, region, consumption_kwh } = req.query as unknown as {
      energy_type: 'electric' | 'gas';
      region: string;
      consumption_kwh: number;
    };
    const offers = await getBestOffers(energy_type, region, consumption_kwh);
    res.json(offers);
  } catch (error) {
    next(error);
  }
});
