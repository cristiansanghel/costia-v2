"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.usersRouter = void 0;
const express_1 = require("express");
const types_1 = require("@costia/types");
const utils_1 = require("@costia/utils");
const client_1 = require("../../db/client");
const validate_1 = require("../../middleware/validate");
exports.usersRouter = (0, express_1.Router)();
exports.usersRouter.get('/me', async (req, res, next) => {
    try {
        const userId = req.user?.userId;
        if (!userId) {
            throw new utils_1.AppError(401, 'UNAUTHORIZED', 'Utilizator neautentificat.');
        }
        const result = await client_1.pool.query('SELECT id, email, name, region, created_at, updated_at FROM users WHERE id = $1', [userId]);
        if (!result.rowCount) {
            throw new utils_1.AppError(404, 'NOT_FOUND', 'Utilizatorul nu a fost gasit.');
        }
        res.json(result.rows[0]);
    }
    catch (error) {
        next(error);
    }
});
exports.usersRouter.patch('/me', (0, validate_1.validate)(types_1.UpdateUserSchema), async (req, res, next) => {
    try {
        const userId = req.user?.userId;
        if (!userId) {
            throw new utils_1.AppError(401, 'UNAUTHORIZED', 'Utilizator neautentificat.');
        }
        const { name, region } = req.body;
        const result = await client_1.pool.query(`
        UPDATE users
        SET name = COALESCE($1, name), region = COALESCE($2, region)
        WHERE id = $3
        RETURNING id, email, name, region, created_at, updated_at
      `, [name ?? null, region ?? null, userId]);
        res.json(result.rows[0]);
    }
    catch (error) {
        next(error);
    }
});
//# sourceMappingURL=routes.js.map