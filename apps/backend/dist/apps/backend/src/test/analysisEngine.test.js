"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@costia/core");
const ocrService_1 = require("../services/ocrService");
describe('analysis calculations', () => {
    it('calculatePricePerKwh(128.82, 116) -> 1.1105', () => {
        expect((0, core_1.round)((0, core_1.calculatePricePerKwh)(128.82, 116), 4)).toBe(1.1105);
    });
    it('computeAnnualSavings(1.11, 0.75, 116) > 0', () => {
        expect((0, core_1.computeAnnualSavings)(1.11, 0.75, 116)).toBeGreaterThan(0);
    });
    it('computePercentageDifference(0.65, 0.57) ~= 14.03%', () => {
        expect((0, core_1.computePercentageDifference)(0.65, 0.57)).toBeCloseTo(14.0351, 4);
    });
    it('getEffectivePricePerKwh(electricInvoice) === 1.11', () => {
        expect((0, core_1.getEffectivePricePerKwh)((0, ocrService_1.getMockInvoiceElectric)())).toBe(1.11);
    });
    it('getEffectivePricePerKwh(gasInvoice) === 0.2135', () => {
        expect((0, core_1.getEffectivePricePerKwh)((0, ocrService_1.getMockInvoiceGas)())).toBe(0.2135);
    });
    it('isCredit(gasInvoice) === true', () => {
        expect((0, core_1.isCredit)((0, ocrService_1.getMockInvoiceGas)())).toBe(true);
    });
});
//# sourceMappingURL=analysisEngine.test.js.map