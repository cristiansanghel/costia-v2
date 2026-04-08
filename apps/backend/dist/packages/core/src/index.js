"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculatePricePerKwh = calculatePricePerKwh;
exports.getEffectivePricePerKwh = getEffectivePricePerKwh;
exports.calculateMonthlyCost = calculateMonthlyCost;
exports.computeAnnualSavings = computeAnnualSavings;
exports.computePercentageDifference = computePercentageDifference;
exports.isCredit = isCredit;
exports.round = round;
exports.formatRON = formatRON;
exports.formatPricePerKwh = formatPricePerKwh;
const utils_1 = require("@costia/utils");
function calculatePricePerKwh(totalCost, consumptionKwh) {
    if (consumptionKwh <= 0) {
        throw new utils_1.AppError(422, 'CALCULATION_ERROR', 'Consumul trebuie sa fie pozitiv.');
    }
    return totalCost / consumptionKwh;
}
function getEffectivePricePerKwh(invoice) {
    if (invoice.energy_type === 'electric') {
        return invoice.final_price_per_kwh;
    }
    if (invoice.is_regularization && invoice.price_periods.length > 0) {
        return invoice.price_periods[invoice.price_periods.length - 1].price_per_kwh;
    }
    return calculatePricePerKwh(invoice.amount_with_vat, invoice.consumption_kwh);
}
function calculateMonthlyCost(offer, consumptionKwh) {
    if (consumptionKwh <= 0) {
        throw new utils_1.AppError(422, 'CALCULATION_ERROR', 'Consumul trebuie sa fie pozitiv.');
    }
    return offer.final_price_per_kwh * consumptionKwh + offer.subscription_fee;
}
function computeAnnualSavings(currentPrice, bestPrice, consumption) {
    return (currentPrice - bestPrice) * consumption * 12;
}
function computePercentageDifference(current, reference) {
    if (reference === 0) {
        return 0;
    }
    return ((current - reference) / reference) * 100;
}
function isCredit(invoice) {
    return invoice.is_credit || invoice.amount_with_vat < 0;
}
function round(value, decimals = 4) {
    const multiplier = 10 ** decimals;
    return Math.round(value * multiplier) / multiplier;
}
function formatRON(amount) {
    return new Intl.NumberFormat('ro-RO', {
        style: 'currency',
        currency: 'RON',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(amount);
}
function formatPricePerKwh(price) {
    return `${round(price, 4).toFixed(4)} RON/kWh`;
}
//# sourceMappingURL=index.js.map