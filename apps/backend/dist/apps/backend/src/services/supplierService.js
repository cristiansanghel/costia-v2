"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedMockPrices = seedMockPrices;
exports.updateSupplierPrices = updateSupplierPrices;
const utils_1 = require("@costia/utils");
const client_1 = require("../db/client");
const MOCK_OFFERS = [
    { supplier_name: 'SPEEH Hidroelectrica SA', supplier_type: 'electric', offer_name: 'Viitor Hidro Standard', energy_type: 'electric', final_price_per_kwh: 0.75, subscription_fee: 0, contract_length: 12, region: 'all', website: 'https://client.hidroelectrica.ro' },
    { supplier_name: 'Enel Energie', supplier_type: 'electric', offer_name: 'Enel Fix 12', energy_type: 'electric', final_price_per_kwh: 0.82, subscription_fee: 0, contract_length: 12, region: 'all' },
    { supplier_name: 'E.ON Energie Romania', supplier_type: 'both', offer_name: 'EON Confort Electric', energy_type: 'electric', final_price_per_kwh: 0.79, subscription_fee: 0, contract_length: 12, region: 'all' },
    { supplier_name: 'Electrica Furnizare', supplier_type: 'both', offer_name: 'Electrica Standard', energy_type: 'electric', final_price_per_kwh: 0.88, subscription_fee: 0, contract_length: 12, region: 'all' },
    { supplier_name: 'CEZ Vanzare', supplier_type: 'electric', offer_name: 'CEZ Simplu', energy_type: 'electric', final_price_per_kwh: 0.84, subscription_fee: 0, contract_length: 12, region: 'all' },
    { supplier_name: 'Engie Romania', supplier_type: 'both', offer_name: 'Engie Electric Plus', energy_type: 'electric', final_price_per_kwh: 0.81, subscription_fee: 0, contract_length: 12, region: 'all' },
    { supplier_name: 'Engie Romania SA', supplier_type: 'both', offer_name: 'Gas Start', energy_type: 'gas', final_price_per_kwh: 0.2356, subscription_fee: 0, contract_length: 12, region: 'all' },
    { supplier_name: 'E.ON Energie Romania', supplier_type: 'both', offer_name: 'EON Confort Gaz', energy_type: 'gas', final_price_per_kwh: 0.241, subscription_fee: 0, contract_length: 12, region: 'all' },
    { supplier_name: 'Electrica Furnizare', supplier_type: 'both', offer_name: 'Electrica Gaz Standard', energy_type: 'gas', final_price_per_kwh: 0.249, subscription_fee: 0, contract_length: 12, region: 'all' },
    { supplier_name: 'Romgaz', supplier_type: 'gas', offer_name: 'Romgaz Casnic', energy_type: 'gas', final_price_per_kwh: 0.218, subscription_fee: 0, contract_length: 12, region: 'all' }
];
async function seedMockPrices() {
    const client = await client_1.pool.connect();
    try {
        await client.query('BEGIN');
        for (const offer of MOCK_OFFERS) {
            const supplierResult = await client.query(`
          INSERT INTO suppliers (name, type, website, active)
          VALUES ($1, $2, $3, true)
          ON CONFLICT (name)
          DO UPDATE SET type = EXCLUDED.type, website = EXCLUDED.website, active = true
          RETURNING id
        `, [offer.supplier_name, offer.supplier_type, offer.website ?? null]);
            const supplierId = supplierResult.rows[0]?.id;
            if (!supplierId) {
                throw new utils_1.AppError(500, 'DB_ERROR', 'Nu s-a putut crea furnizorul.');
            }
            await client.query(`
          INSERT INTO offers (
            supplier_id,
            offer_name,
            energy_type,
            final_price_per_kwh,
            subscription_fee,
            contract_length,
            region,
            valid_from,
            valid_to
          )
          VALUES ($1, $2, $3, $4, $5, $6, $7, NOW(), NOW() + INTERVAL '90 days')
          ON CONFLICT (supplier_id, offer_name)
          DO UPDATE SET
            energy_type = EXCLUDED.energy_type,
            final_price_per_kwh = EXCLUDED.final_price_per_kwh,
            subscription_fee = EXCLUDED.subscription_fee,
            contract_length = EXCLUDED.contract_length,
            region = EXCLUDED.region,
            valid_from = EXCLUDED.valid_from,
            valid_to = EXCLUDED.valid_to,
            last_updated = NOW()
        `, [
                supplierId,
                offer.offer_name,
                offer.energy_type,
                offer.final_price_per_kwh,
                offer.subscription_fee,
                offer.contract_length,
                offer.region
            ]);
        }
        await client.query('COMMIT');
    }
    catch (error) {
        await client.query('ROLLBACK');
        throw error;
    }
    finally {
        client.release();
    }
}
async function updateSupplierPrices() {
    if (process.env.SCRAPER_MODE === 'disabled') {
        return;
    }
    if (process.env.SCRAPER_MODE === 'mock') {
        await seedMockPrices();
        return;
    }
    throw new utils_1.AppError(502, 'EXTERNAL_API_ERROR', 'Scraperul real nu este implementat inca.');
}
//# sourceMappingURL=supplierService.js.map