import {
  calculatePricePerKwh,
  computeAnnualSavings,
  computePercentageDifference,
  getEffectivePricePerKwh,
  isCredit,
  round
} from '@costia/core';
import { getMockInvoiceElectric, getMockInvoiceGas } from '../services/ocrService';

describe('analysis calculations', () => {
  it('calculatePricePerKwh(128.82, 116) -> 1.1105', () => {
    expect(round(calculatePricePerKwh(128.82, 116), 4)).toBe(1.1105);
  });

  it('computeAnnualSavings(1.11, 0.75, 116) > 0', () => {
    expect(computeAnnualSavings(1.11, 0.75, 116)).toBeGreaterThan(0);
  });

  it('computePercentageDifference(0.65, 0.57) ~= 14.03%', () => {
    expect(computePercentageDifference(0.65, 0.57)).toBeCloseTo(14.0351, 4);
  });

  it('getEffectivePricePerKwh(electricInvoice) === 1.11', () => {
    expect(getEffectivePricePerKwh(getMockInvoiceElectric())).toBe(1.11);
  });

  it('getEffectivePricePerKwh(gasInvoice) === 0.2135', () => {
    expect(getEffectivePricePerKwh(getMockInvoiceGas())).toBe(0.2135);
  });

  it('isCredit(gasInvoice) === true', () => {
    expect(isCredit(getMockInvoiceGas())).toBe(true);
  });
});
