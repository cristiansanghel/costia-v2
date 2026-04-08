import { Router } from 'express';
import { LeadSchema } from '@costia/types';
import { pool } from '../../db/client';
import { validate } from '../../middleware/validate';

export const leadsRouter = Router();

leadsRouter.post('/', validate(LeadSchema), async (req, res, next) => {
  try {
    const { name, email, phone, service_type, analysis_id } = req.body;
    const result = await pool.query<{ id: string }>(
      `
        INSERT INTO leads (name, email, phone, service_type, analysis_id)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING id
      `,
      [name, email, phone, service_type, analysis_id ?? null]
    );

    res.status(201).json({
      success: true,
      message: 'Lead inregistrat cu succes.',
      leadId: result.rows[0]?.id
    });
  } catch (error) {
    next(error);
  }
});
