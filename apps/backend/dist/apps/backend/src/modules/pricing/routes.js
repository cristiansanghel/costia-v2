"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pricingRouter = void 0;
const express_1 = require("express");
const plans = [
    { id: 'free', name: 'Free', price_ron: 0, features: ['Analiza instant', 'Comparatie piata'], cta: 'Incepe gratuit' },
    { id: 'pro', name: 'Pro', price_ron: 99, features: ['Suport prioritar', 'Raport extins', 'Recomandari personalizate'], cta: 'Alege Pro' },
    { id: 'enterprise', name: 'Enterprise', price_ron: 499, features: ['Manager dedicat', 'Flux personalizat', 'Automatizari avansate'], cta: 'Contacteaza-ne' }
];
exports.pricingRouter = (0, express_1.Router)();
exports.pricingRouter.get('/', (_req, res) => {
    res.json(plans);
});
//# sourceMappingURL=routes.js.map