import type { Offer, ParsedInvoice } from '@costia/types';
export declare function calculatePricePerKwh(totalCost: number, consumptionKwh: number): number;
export declare function getEffectivePricePerKwh(invoice: ParsedInvoice): number;
export declare function calculateMonthlyCost(offer: Offer, consumptionKwh: number): number;
export declare function computeAnnualSavings(currentPrice: number, bestPrice: number, consumption: number): number;
export declare function computePercentageDifference(current: number, reference: number): number;
export declare function isCredit(invoice: ParsedInvoice): boolean;
export declare function round(value: number, decimals?: number): number;
export declare function formatRON(amount: number): string;
export declare function formatPricePerKwh(price: number): string;
//# sourceMappingURL=index.d.ts.map