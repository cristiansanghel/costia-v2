"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const cors_1 = __importDefault(require("cors"));
const express_1 = __importDefault(require("express"));
const env_1 = require("./config/env");
const authenticate_1 = require("./middleware/authenticate");
const errorHandler_1 = require("./middleware/errorHandler");
const rateLimiter_1 = require("./middleware/rateLimiter");
const requestLogger_1 = require("./middleware/requestLogger");
const routes_1 = require("./modules/analysis/routes");
const routes_2 = require("./modules/auth/routes");
const routes_3 = require("./modules/invoices/routes");
const routes_4 = require("./modules/leads/routes");
const routes_5 = require("./modules/offers/routes");
const routes_6 = require("./modules/pricing/routes");
const routes_7 = require("./modules/users/routes");
const supplierService_1 = require("./services/supplierService");
exports.app = (0, express_1.default)();
exports.app.use((0, cors_1.default)({
    origin: ['http://localhost:5173', 'http://localhost:5175', 'http://frontend:5173'],
    credentials: true
}));
exports.app.use((0, cookie_parser_1.default)());
exports.app.use(express_1.default.json({ limit: '10mb' }));
exports.app.use(requestLogger_1.requestLogger);
exports.app.use(rateLimiter_1.rateLimiter);
exports.app.use('/api/auth', routes_2.authRouter);
exports.app.use('/api/leads', routes_4.leadsRouter);
exports.app.use('/api/pricing', routes_6.pricingRouter);
exports.app.use('/api/analysis', routes_1.analysisRouter);
exports.app.use('/api/invoices', authenticate_1.authenticateJWT, routes_3.invoicesRouter);
exports.app.use('/api/offers', authenticate_1.authenticateJWT, routes_5.offersRouter);
exports.app.use('/api/users', authenticate_1.authenticateJWT, routes_7.usersRouter);
exports.app.post('/internal/suppliers/update', async (_req, res, next) => {
    try {
        await (0, supplierService_1.updateSupplierPrices)();
        res.json({ success: true });
    }
    catch (error) {
        next(error);
    }
});
exports.app.get('/health', (_req, res) => {
    res.json({
        status: 'ok',
        version: '2.0.0',
        timestamp: new Date().toISOString()
    });
});
exports.app.use(errorHandler_1.errorHandler);
if (process.env.NODE_ENV !== 'test') {
    exports.app.listen(env_1.env.PORT, env_1.env.HOST, () => {
        console.log(`COSTIA v2 backend running on ${env_1.env.HOST}:${env_1.env.PORT}`);
    });
}
//# sourceMappingURL=app.js.map