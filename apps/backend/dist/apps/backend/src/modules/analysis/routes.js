"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.analysisRouter = void 0;
const express_1 = require("express");
const types_1 = require("@costia/types");
const authenticate_1 = require("../../middleware/authenticate");
const validate_1 = require("../../middleware/validate");
const analysisEngine_1 = require("../../services/analysisEngine");
exports.analysisRouter = (0, express_1.Router)();
exports.analysisRouter.post('/analyze', authenticate_1.optionalJWT, (0, validate_1.validate)(types_1.AnalyzeRequestSchema), async (req, res, next) => {
    try {
        const analysis = await (0, analysisEngine_1.runAnalysis)(req.body, req.user?.region);
        res.json(analysis);
    }
    catch (error) {
        next(error);
    }
});
//# sourceMappingURL=routes.js.map