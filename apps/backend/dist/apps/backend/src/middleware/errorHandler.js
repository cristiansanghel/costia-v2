"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
const utils_1 = require("@costia/utils");
function errorHandler(error, _req, res, _next) {
    if (error instanceof utils_1.AppError) {
        const message = error.code === 'INVOICE_CREDIT'
            ? 'Aceasta este o factura de regularizare. Nu se poate efectua analiza pe o factura negativa.'
            : error.message;
        res.status(error.statusCode).json({
            success: false,
            code: error.code,
            message
        });
        return;
    }
    res.status(500).json({
        success: false,
        code: 'INTERNAL_ERROR',
        message: 'A aparut o eroare interna.'
    });
}
//# sourceMappingURL=errorHandler.js.map