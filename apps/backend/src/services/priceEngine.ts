import { calculateMonthlyCost } from '@costia/core';
import type { EnergyType, Offer } from '@costia/types';
import { AppError } from '@costia/utils';
import { pool } from '../db/client';

interface OfferRow {
  id: string;
  supplier_name: string;
  offer_name: string;
  energy_type: EnergyType;
  final_price_per_kwh: string;
  subscription_fee: string;
  contract_length: number;
  region: string;
}

export async function getOffers(energyType: EnergyType, region: string): Promise<Offer[]> {
  try {
    const result = await pool.query<OfferRow>(
      `
        SELECT
          o.id,
          s.name AS supplier_name,
          o.offer_name,
          o.energy_type,
          o.final_price_per_kwh,
          o.subscription_fee,
          o.contract_length,
          o.region
        FROM offers o
        INNER JOIN suppliers s ON s.id = o.supplier_id
        WHERE o.energy_type = $1
          AND (o.region = $2 OR o.region = 'all')
          AND o.valid_to >= NOW()
        ORDER BY o.final_price_per_kwh ASC, o.subscription_fee ASC
      `,
      [energyType, region]
    );

    return result.rows.map((row) => ({
      id: row.id,
      supplier_name: row.supplier_name,
      offer_name: row.offer_name,
      energy_type: row.energy_type,
      final_price_per_kwh: Number(row.final_price_per_kwh),
      subscription_fee: Number(row.subscription_fee),
      monthly_cost: 0,
      annual_cost: 0,
      contract_length: row.contract_length,
      region: row.region
    }));
  } catch {
    throw new AppError(500, 'DB_ERROR', 'Nu s-au putut incarca ofertele.');
  }
}

export async function getBestOffers(
  energyType: EnergyType,
  region: string,
  consumptionKwh: number
): Promise<Offer[]> {
  const offers = await getOffers(energyType, region);

  return offers
    .map((offer) => {
      const monthlyCost = calculateMonthlyCost(offer, consumptionKwh);
      return {
        ...offer,
        monthly_cost: monthlyCost,
        annual_cost: monthlyCost * 12
      };
    })
    .sort((left, right) => left.monthly_cost - right.monthly_cost);
}
