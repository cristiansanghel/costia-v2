"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.leadsRouter = void 0;
const express_1 = require("express");
const types_1 = require("@costia/types");
const client_1 = require("../../db/client");
const validate_1 = require("../../middleware/validate");
exports.leadsRouter = (0, express_1.Router)();
exports.leadsRouter.post('/', (0, validate_1.validate)(types_1.LeadSchema), async (req, res, next) => {
    try {
        const { name, email, phone, service_type, analysis_id } = req.body;
        const result = await client_1.pool.query(`
        INSERT INTO leads (name, email, phone, service_type, analysis_id)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING id
      `, [name, email, phone, service_type, analysis_id ?? null]);
        res.status(201).json({
            success: true,
            message: 'Lead inregistrat cu succes.',
            leadId: result.rows[0]?.id
        });
    }
    catch (error) {
        next(error);
    }
});
//# sourceMappingURL=routes.js.map