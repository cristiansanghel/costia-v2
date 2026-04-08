import type { EnergyType, Offer } from '@costia/types';
export declare function getOffers(energyType: EnergyType, region: string): Promise<Offer[]>;
export declare function getBestOffers(energyType: EnergyType, region: string, consumptionKwh: number): Promise<Offer[]>;
//# sourceMappingURL=priceEngine.d.ts.map