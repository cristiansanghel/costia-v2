"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMockInvoiceElectric = getMockInvoiceElectric;
exports.getMockInvoiceGas = getMockInvoiceGas;
exports.parseInvoice = parseInvoice;
const types_1 = require("@costia/types");
const utils_1 = require("@costia/utils");
const env_1 = require("../config/env");
const ALLOWED_TYPES = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'];
function getMockInvoiceElectric() {
    return types_1.ParsedInvoiceElectricSchema.parse({
        energy_type: 'electric',
        supplier_name: 'SPEEH HIDROELECTRICA SA',
        invoice_number: '26101492668',
        invoice_series: 'FX',
        contract_number: '2023.53.3875',
        client_code: '9900476945',
        offer_name: 'Viitor Hidro',
        period_start: '01.01.2026',
        period_end: '31.01.2026',
        issue_date: '13.02.2026',
        due_date: '30.03.2026',
        consumption_kwh: 116,
        meter_index_old: 10166,
        meter_index_new: 10282,
        meter_serial: 'UAEEEDN20810321259',
        energy_price_per_kwh: 0.45,
        final_price_per_kwh: 1.11,
        price_breakdown: {
            distribution: 0.31739,
            system_services: 0.0147,
            tg: 0.00363,
            tl: 0.03645,
            cogenerare: 0.0136,
            cfd: 0.000144,
            green_certificates: 0.074019,
            excise: 0.00768
        },
        amount_without_vat: 106.46,
        vat_amount: 22.36,
        vat_percent: 21,
        penalties: 1.55,
        amount_with_vat: 128.82,
        previous_balance: 149.89,
        total_payable: 280.26,
        is_regularization: false,
        is_credit: false
    });
}
function getMockInvoiceGas() {
    return types_1.ParsedInvoiceGasSchema.parse({
        energy_type: 'gas',
        supplier_name: 'ENGIE Romania S.A.',
        invoice_number: '10818783471',
        invoice_series: 'ENG',
        contract_number: '3005492467',
        client_code: '191033621746',
        offer_name: 'Gas Start',
        period_start: '23.12.2025',
        period_end: '25.03.2026',
        issue_date: '27.03.2026',
        due_date: '27.04.2026',
        consumption_mc: 12,
        consumption_kwh: 130.284,
        pcs_kwh_per_mc: 10.857,
        meter_index_old: 307,
        meter_index_new: 319,
        meter_serial: '1929100',
        is_regularization: true,
        is_credit: true,
        price_periods: [
            {
                period_start: '23.12.2025',
                period_end: '31.12.2025',
                price_per_kwh: 0.2562,
                amount_without_vat: -8.1,
                vat_amount: -1.7,
                amount_with_vat: -9.8
            },
            {
                period_start: '01.01.2026',
                period_end: '31.01.2026',
                price_per_kwh: 0.2356,
                amount_without_vat: -27.12,
                vat_amount: -5.7,
                amount_with_vat: -32.82
            },
            {
                period_start: '01.02.2026',
                period_end: '28.02.2026',
                price_per_kwh: 0.23502,
                amount_without_vat: -19.75,
                vat_amount: -4.14,
                amount_with_vat: -23.89
            },
            {
                period_start: '01.03.2026',
                period_end: '25.03.2026',
                price_per_kwh: 0.2135,
                amount_without_vat: 7.48,
                vat_amount: 1.57,
                amount_with_vat: 9.05
            }
        ],
        price_breakdown: {
            furnizare_lei_mwh: 15,
            distributie_lei_mwh: 68.87,
            transport_lei_mwh: 10,
            inmagazinare_lei_mwh: 7.61,
            achizitie_lei_mwh: 132.08
        },
        amount_without_vat: -47.49,
        vat_amount: -9.97,
        vat_percent: 21,
        amount_with_vat: -57.46,
        previous_balance: 41.35,
        total_payable: -16.11,
        penalties: 0
    });
}
async function parseInvoice(fileBuffer, mimeType, filename = '') {
    if (!fileBuffer.length) {
        throw new utils_1.AppError(422, 'OCR_FAILED', 'Fisierul nu poate fi procesat.');
    }
    if (!ALLOWED_TYPES.includes(mimeType)) {
        throw new utils_1.AppError(422, 'OCR_FAILED', 'Formatul fisierului nu este suportat.');
    }
    if (env_1.env.OCR_PROVIDER === 'mock') {
        const lowerName = filename.toLowerCase();
        if (lowerName.includes('gaz') || lowerName.includes('gas')) {
            return getMockInvoiceGas();
        }
        return getMockInvoiceElectric();
    }
    throw new utils_1.AppError(502, 'EXTERNAL_API_ERROR', 'Providerul OCR configurat nu este disponibil.');
}
//# sourceMappingURL=ocrService.js.map