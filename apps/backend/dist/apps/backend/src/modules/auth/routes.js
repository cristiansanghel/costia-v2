"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRouter = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const express_1 = require("express");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const types_1 = require("@costia/types");
const utils_1 = require("@costia/utils");
const env_1 = require("../../config/env");
const client_1 = require("../../db/client");
const validate_1 = require("../../middleware/validate");
exports.authRouter = (0, express_1.Router)();
function signTokens(payload) {
    return {
        accessToken: jsonwebtoken_1.default.sign(payload, env_1.env.JWT_SECRET, { expiresIn: '15m' }),
        refreshToken: jsonwebtoken_1.default.sign(payload, env_1.env.JWT_REFRESH_SECRET, { expiresIn: '7d' })
    };
}
exports.authRouter.post('/register', (0, validate_1.validate)(types_1.RegisterSchema), async (req, res, next) => {
    try {
        const { email, password, region, name } = req.body;
        const existing = await client_1.pool.query('SELECT id FROM users WHERE email = $1', [email]);
        if (existing.rowCount) {
            throw new utils_1.AppError(409, 'CONFLICT', 'Exista deja un utilizator cu acest email.');
        }
        const passwordHash = await bcryptjs_1.default.hash(password, 10);
        const result = await client_1.pool.query(`
        INSERT INTO users (email, password_hash, region, name)
        VALUES ($1, $2, $3, $4)
        RETURNING id
      `, [email, passwordHash, region, name ?? null]);
        const userId = result.rows[0]?.id;
        if (!userId) {
            throw new utils_1.AppError(500, 'DB_ERROR', 'Utilizatorul nu a putut fi creat.');
        }
        const tokens = signTokens({ userId, email, region, name });
        res.cookie('refreshToken', tokens.refreshToken, {
            httpOnly: true,
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });
        res.status(201).json({ success: true, accessToken: tokens.accessToken });
    }
    catch (error) {
        next(error);
    }
});
exports.authRouter.post('/login', (0, validate_1.validate)(types_1.LoginSchema), async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const result = await client_1.pool.query('SELECT id, email, password_hash, region, name FROM users WHERE email = $1', [email]);
        const user = result.rows[0];
        if (!user) {
            throw new utils_1.AppError(401, 'UNAUTHORIZED', 'Credentiale invalide.');
        }
        const matches = await bcryptjs_1.default.compare(password, user.password_hash);
        if (!matches) {
            throw new utils_1.AppError(401, 'UNAUTHORIZED', 'Credentiale invalide.');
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
    }
    catch (error) {
        next(error);
    }
});
exports.authRouter.post('/refresh', async (req, res, next) => {
    try {
        const token = req.cookies.refreshToken;
        if (!token) {
            throw new utils_1.AppError(401, 'UNAUTHORIZED', 'Refresh token lipsa.');
        }
        const payload = jsonwebtoken_1.default.verify(token, env_1.env.JWT_REFRESH_SECRET);
        const tokens = signTokens(payload);
        res.cookie('refreshToken', tokens.refreshToken, {
            httpOnly: true,
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });
        res.json({ success: true, accessToken: tokens.accessToken });
    }
    catch (error) {
        next(error);
    }
});
exports.authRouter.post('/logout', (_req, res) => {
    res.clearCookie('refreshToken');
    res.json({ success: true });
});
//# sourceMappingURL=routes.js.map