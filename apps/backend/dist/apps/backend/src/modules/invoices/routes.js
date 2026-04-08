"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.invoicesRouter = void 0;
const express_1 = require("express");
const multer_1 = __importDefault(require("multer"));
const ocrService_1 = require("../../services/ocrService");
const analysisEngine_1 = require("../../services/analysisEngine");
const upload = (0, multer_1.default)({
    storage: multer_1.default.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024 }
});
exports.invoicesRouter = (0, express_1.Router)();
exports.invoicesRouter.post('/upload', upload.single('file'), async (req, res, next) => {
    try {
        if (!req.file) {
            throw new Error('Fisier lipsa');
        }
        const parsed = await (0, ocrService_1.parseInvoice)(req.file.buffer, req.file.mimetype, req.file.originalname);
        if (parsed.is_credit) {
            res.json({ parsed, warning: 'Factura de regularizare' });
            return;
        }
        res.json(parsed);
    }
    catch (error) {
        next(error);
    }
});
exports.invoicesRouter.post('/upload-and-analyze', upload.single('file'), async (req, res, next) => {
    try {
        if (!req.file) {
            throw new Error('Fisier lipsa');
        }
        const parsed = await (0, ocrService_1.parseInvoice)(req.file.buffer, req.file.mimetype, req.file.originalname);
        const analysis = await (0, analysisEngine_1.runAnalysis)(parsed, req.user?.region);
        res.json({ invoice: parsed, analysis });
    }
    catch (error) {
        next(error);
    }
});
//# sourceMappingURL=routes.js.map