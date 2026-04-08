import bcrypt from 'bcryptjs';
import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { LoginSchema, RegisterSchema } from '@costia/types';
import { AppError } from '@costia/utils';
import { env } from '../../config/env';
import { pool } from '../../db/client';
import { validate } from '../../middleware/validate';

interface DbUser {
  id: string;
  email: string;
  password_hash: string;
  region: string;
  name: string | null;
}

export const authRouter = Router();

function signTokens(payload: { userId: string; email: string; region: string; name?: string }) {
  return {
    accessToken: jwt.sign(payload, env.JWT_SECRET, { expiresIn: '15m' }),
    refreshToken: jwt.sign(payload, env.JWT_REFRESH_SECRET, { expiresIn: '7d' })
  };
}

authRouter.post('/register', validate(RegisterSchema), async (req, res, next) => {
  try {
    const { email, password, region, name } = req.body;
    const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email]);

    if (existing.rowCount) {
      throw new AppError(409, 'CONFLICT', 'Exista deja un utilizator cu acest email.');
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const result = await pool.query<{ id: string }>(
      `
        INSERT INTO users (email, password_hash, region, name)
        VALUES ($1, $2, $3, $4)
        RETURNING id
      `,
      [email, passwordHash, region, name ?? null]
    );

    const userId = result.rows[0]?.id;
    if (!userId) {
      throw new AppError(500, 'DB_ERROR', 'Utilizatorul nu a putut fi creat.');
    }

    const tokens = signTokens({ userId, email, region, name });

    res.cookie('refreshToken', tokens.refreshToken, {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.status(201).json({ success: true, accessToken: tokens.accessToken });
  } catch (error) {
    next(error);
  }
});

authRouter.post('/login', validate(LoginSchema), async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const result = await pool.query<DbUser>(
      'SELECT id, email, password_hash, region, name FROM users WHERE email = $1',
      [email]
    );
    const user = result.rows[0];

    if (!user) {
      throw new AppError(401, 'UNAUTHORIZED', 'Credentiale invalide.');
    }

    const matches = await bcrypt.compare(password, user.password_hash);
    if (!matches) {
      throw new AppError(401, 'UNAUTHORIZED', 'Credentiale invalide.');
    }

    const tokens = signTokens({
      userId: user.id,
      email: user.email,
      region: user.region,
      name: user.name ?? undefined
    });

    res.cookie('refreshToken', tokens.refreshToken, {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.json({ success: true, accessToken: tokens.accessToken });
  } catch (error) {
    next(error);
  }
});

authRouter.post('/refresh', async (req, res, next) => {
  try {
    const token = req.cookies.refreshToken as string | undefined;
    if (!token) {
      throw new AppError(401, 'UNAUTHORIZED', 'Refresh token lipsa.');
    }

    const payload = jwt.verify(token, env.JWT_REFRESH_SECRET) as {
      userId: string;
      email: string;
      region: string;
      name?: string;
    };

    const tokens = signTokens(payload);

    res.cookie('refreshToken', tokens.refreshToken, {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.json({ success: true, accessToken: tokens.accessToken });
  } catch (error) {
    next(error);
  }
});

authRouter.post('/logout', (_req, res) => {
  res.clearCookie('refreshToken');
  res.json({ success: true });
});
