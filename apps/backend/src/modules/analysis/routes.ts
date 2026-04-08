import { Router } from 'express';
import { AnalyzeRequestSchema } from '@costia/types';
import { optionalJWT } from '../../middleware/authenticate';
import { validate } from '../../middleware/validate';
import { runAnalysis } from '../../services/analysisEngine';

export const analysisRouter = Router();

analysisRouter.post('/analyze', optionalJWT, validate(AnalyzeRequestSchema), async (req, res, next) => {
  try {
    const analysis = await runAnalysis(req.body, req.user?.region);
    res.json(analysis);
  } catch (error) {
    next(error);
  }
});
