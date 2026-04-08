"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runAnalysis = runAnalysis;
const core_1 = require("@costia/core");
const utils_1 = require("@costia/utils");
const env_1 = require("../config/env");
const priceEngine_1 = require("./priceEngine");
function isParsedInvoice(payload) {
    return 'invoice_number' in payload;
}
function getMarketAverage(energyType) {
    return energyType === 'electric'
        ? Number(env_1.env.MARKET_AVERAGE_ELECTRIC)
        : Number(env_1.env.MARKET_AVERAGE_GAS);
}
async function runAnalysis(payload, regionFallback) {
    if (isParsedInvoice(payload) && (0, core_1.isCredit)(payload)) {
        throw new utils_1.AppError(422, 'INVOICE_CREDIT', 'Aceasta este o factura de regularizare.');
    }
    const energyType = payload.energy_type;
    const consumption = payload.consumption_kwh;
    const region = isParsedInvoice(payload) ? regionFallback ?? 'all' : payload.region ?? regionFallback ?? 'all';
    const effectivePrice = isParsedInvoice(payload)
        ? (0, core_1.getEffectivePricePerKwh)(payload)
        : (0, core_1.calculatePricePerKwh)(payload.total_cost, payload.consumption_kwh);
    const rankedOffers = await (0, priceEngine_1.getBestOffers)(energyType, region, consumption);
    const bestOffer = rankedOffers[0];
    if (!bestOffer) {
        throw new utils_1.AppError(404, 'NOT_FOUND', 'Nu exista oferte disponibile.');
    }
    const marketAverage = getMarketAverage(energyType);
    const currentMonthlyCost = effectivePrice * consumption;
    const annualSavings = (0, core_1.computeAnnualSavings)(effectivePrice, bestOffer.final_price_per_kwh, consumption);
    const percentageDifference = (0, core_1.computePercentageDifference)(effectivePrice, marketAverage);
    return {
        energy_type: energyType,
        consumption_kwh: consumption,
        effective_price_per_kwh: effectivePrice,
        total_cost: isParsedInvoice(payload) ? payload.amount_with_vat : payload.total_cost,
        is_credit: isParsedInvoice(payload) ? payload.is_credit : false,
        best_offer: bestOffer,
        current_monthly_cost: currentMonthlyCost,
        best_monthly_cost: bestOffer.monthly_cost,
        annual_savings: annualSavings,
        ranked_offers: rankedOffers,
        invoice_breakdown: isParsedInvoice(payload) ? payload.price_breakdown : undefined,
        market_average_price: marketAverage,
        percentage_difference: percentageDifference
    };
}
//# sourceMappingURL=analysisEngine.js.map