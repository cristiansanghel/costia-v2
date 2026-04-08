import { Router } from 'express';
import { UpdateUserSchema } from '@costia/types';
import { AppError } from '@costia/utils';
import { pool } from '../../db/client';
import { validate } from '../../middleware/validate';

export const usersRouter = Router();

usersRouter.get('/me', async (req, res, next) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      throw new AppError(401, 'UNAUTHORIZED', 'Utilizator neautentificat.');
    }

    const result = await pool.query(
      'SELECT id, email, name, region, created_at, updated_at FROM users WHERE id = $1',
      [userId]
    );

    if (!result.rowCount) {
      throw new AppError(404, 'NOT_FOUND', 'Utilizatorul nu a fost gasit.');
    }

    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

usersRouter.patch('/me', validate(UpdateUserSchema), async (req, res, next) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      throw new AppError(401, 'UNAUTHORIZED', 'Utilizator neautentificat.');
    }

    const { name, region } = req.body;
    const result = await pool.query(
      `
        UPDATE users
        SET name = COALESCE($1, name), region = COALESCE($2, region)
        WHERE id = $3
        RETURNING id, email, name, region, created_at, updated_at
      `,
      [name ?? null, region ?? null, userId]
    );

    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});
