import type { Offer, ParsedInvoice } from '@costia/types';
import { AppError } from '@costia/utils';

export function calculatePricePerKwh(totalCost: number, consumptionKwh: number): number {
  if (consumptionKwh <= 0) {
    throw new AppError(422, 'CALCULATION_ERROR', 'Consumul trebuie sa fie pozitiv.');
  }

  return totalCost / consumptionKwh;
}

export function getEffectivePricePerKwh(invoice: ParsedInvoice): number {
  if (invoice.energy_type === 'electric') {
    return invoice.final_price_per_kwh;
  }

  if (invoice.is_regularization && invoice.price_periods.length > 0) {
    return invoice.price_periods[invoice.price_periods.length - 1].price_per_kwh;
  }

  return calculatePricePerKwh(invoice.amount_with_vat, invoice.consumption_kwh);
}

export function calculateMonthlyCost(offer: Offer, consumptionKwh: number): number {
  if (consumptionKwh <= 0) {
    throw new AppError(422, 'CALCULATION_ERROR', 'Consumul trebuie sa fie pozitiv.');
  }

  return offer.final_price_per_kwh * consumptionKwh + offer.subscription_fee;
}

export function computeAnnualSavings(currentPrice: number, bestPrice: number, consumption: number): number {
  return (currentPrice - bestPrice) * consumption * 12;
}

export function computePercentageDifference(current: number, reference: number): number {
  if (reference === 0) {
    return 0;
  }

  return ((current - reference) / reference) * 100;
}

export function isCredit(invoice: ParsedInvoice): boolean {
  return invoice.is_credit || invoice.amount_with_vat < 0;
}

export function round(value: number, decimals = 4): number {
  const multiplier = 10 ** decimals;
  return Math.round(value * multiplier) / multiplier;
}

export function formatRON(amount: number): string {
  return new Intl.NumberFormat('ro-RO', {
    style: 'currency',
    currency: 'RON',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount);
}

export function formatPricePerKwh(price: number): string {
  return `${round(price, 4).toFixed(4)} RON/kWh`;
}
