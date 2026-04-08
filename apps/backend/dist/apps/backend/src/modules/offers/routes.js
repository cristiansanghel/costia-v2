"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.offersRouter = void 0;
const express_1 = require("express");
const types_1 = require("@costia/types");
const validate_1 = require("../../middleware/validate");
const priceEngine_1 = require("../../services/priceEngine");
exports.offersRouter = (0, express_1.Router)();
exports.offersRouter.get('/', (0, validate_1.validate)(types_1.OfferQuerySchema, 'query'), async (req, res, next) => {
    try {
        const { energy_type, region, consumption_kwh } = req.query;
        const offers = await (0, priceEngine_1.getBestOffers)(energy_type, region, consumption_kwh);
        res.json(offers);
    }
    catch (error) {
        next(error);
    }
});
//# sourceMappingURL=routes.js.map