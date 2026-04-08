import {
  calculatePricePerKwh,
  computeAnnualSavings,
  computePercentageDifference,
  getEffectivePricePerKwh,
  isCredit
} from '@costia/core';
import type { AnalysisResult, AnalyzeInput, EnergyType, ParsedInvoice } from '@costia/types';
import { AppError } from '@costia/utils';
import { env } from '../config/env';
import { getBestOffers } from './priceEngine';

type AnalysisPayload = AnalyzeInput | ParsedInvoice;

function isParsedInvoice(payload: AnalysisPayload): payload is ParsedInvoice {
  return 'invoice_number' in payload;
}

function getMarketAverage(energyType: EnergyType): number {
  return energyType === 'electric'
    ? Number(env.MARKET_AVERAGE_ELECTRIC)
    : Number(env.MARKET_AVERAGE_GAS);
}

export async function runAnalysis(
  payload: AnalysisPayload,
  regionFallback?: string
): Promise<AnalysisResult> {
  if (isParsedInvoice(payload) && isCredit(payload)) {
    throw new AppError(422, 'INVOICE_CREDIT', 'Aceasta este o factura de regularizare.');
  }

  const energyType = payload.energy_type;
  const consumption = payload.consumption_kwh;
  const region = isParsedInvoice(payload) ? regionFallback ?? 'all' : payload.region ?? regionFallback ?? 'all';
  const effectivePrice = isParsedInvoice(payload)
    ? getEffectivePricePerKwh(payload)
    : calculatePricePerKwh(payload.total_cost, payload.consumption_kwh);
  const rankedOffers = await getBestOffers(energyType, region, consumption);
  const bestOffer = rankedOffers[0];

  if (!bestOffer) {
    throw new AppError(404, 'NOT_FOUND', 'Nu exista oferte disponibile.');
  }

  const marketAverage = getMarketAverage(energyType);
  const currentMonthlyCost = effectivePrice * consumption;
  const annualSavings = computeAnnualSavings(effectivePrice, bestOffer.final_price_per_kwh, consumption);
  const percentageDifference = computePercentageDifference(effectivePrice, marketAverage);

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
