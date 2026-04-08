"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateUserSchema = exports.OfferQuerySchema = exports.LeadSchema = exports.AnalyzeRequestSchema = exports.ParsedInvoiceSchema = exports.ParsedInvoiceGasSchema = exports.ParsedInvoiceElectricSchema = exports.GasPriceBreakdownSchema = exports.GasPricePeriodSchema = exports.ElectricPriceBreakdownSchema = exports.AnalyzeInputSchema = exports.LoginSchema = exports.RegisterSchema = exports.EnergyTypeSchema = void 0;
const zod_1 = require("zod");
exports.EnergyTypeSchema = zod_1.z.enum(['electric', 'gas']);
exports.RegisterSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(8),
    region: zod_1.z.string().min(1),
    name: zod_1.z.string().min(2).optional()
});
exports.LoginSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(1)
});
exports.AnalyzeInputSchema = zod_1.z.object({
    energy_type: exports.EnergyTypeSchema,
    consumption_kwh: zod_1.z.number().positive(),
    total_cost: zod_1.z.number(),
    region: zod_1.z.string().optional()
});
exports.ElectricPriceBreakdownSchema = zod_1.z.object({
    distribution: zod_1.z.number(),
    system_services: zod_1.z.number(),
    tg: zod_1.z.number(),
    tl: zod_1.z.number(),
    cogenerare: zod_1.z.number(),
    cfd: zod_1.z.number(),
    green_certificates: zod_1.z.number(),
    excise: zod_1.z.number()
});
exports.GasPricePeriodSchema = zod_1.z.object({
    period_start: zod_1.z.string(),
    period_end: zod_1.z.string(),
    price_per_kwh: zod_1.z.number(),
    amount_without_vat: zod_1.z.number(),
    vat_amount: zod_1.z.number(),
    amount_with_vat: zod_1.z.number()
});
exports.GasPriceBreakdownSchema = zod_1.z.object({
    furnizare_lei_mwh: zod_1.z.number(),
    distributie_lei_mwh: zod_1.z.number(),
    transport_lei_mwh: zod_1.z.number(),
    inmagazinare_lei_mwh: zod_1.z.number(),
    achizitie_lei_mwh: zod_1.z.number()
});
exports.ParsedInvoiceElectricSchema = zod_1.z.object({
    energy_type: zod_1.z.literal('electric'),
    supplier_name: zod_1.z.string(),
    invoice_number: zod_1.z.string(),
    invoice_series: zod_1.z.string().optional(),
    contract_number: zod_1.z.string().optional(),
    client_code: zod_1.z.string().optional(),
    offer_name: zod_1.z.string().optional(),
    period_start: zod_1.z.string(),
    period_end: zod_1.z.string(),
    issue_date: zod_1.z.string().optional(),
    due_date: zod_1.z.string().optional(),
    consumption_kwh: zod_1.z.number().positive(),
    meter_index_old: zod_1.z.number().optional(),
    meter_index_new: zod_1.z.number().optional(),
    meter_serial: zod_1.z.string().optional(),
    energy_price_per_kwh: zod_1.z.number().optional(),
    final_price_per_kwh: zod_1.z.number().positive(),
    price_breakdown: exports.ElectricPriceBreakdownSchema,
    amount_without_vat: zod_1.z.number(),
    vat_amount: zod_1.z.number(),
    vat_percent: zod_1.z.number(),
    penalties: zod_1.z.number(),
    amount_with_vat: zod_1.z.number(),
    previous_balance: zod_1.z.number(),
    total_payable: zod_1.z.number(),
    is_regularization: zod_1.z.boolean(),
    is_credit: zod_1.z.boolean()
});
exports.ParsedInvoiceGasSchema = zod_1.z.object({
    energy_type: zod_1.z.literal('gas'),
    supplier_name: zod_1.z.string(),
    invoice_number: zod_1.z.string(),
    invoice_series: zod_1.z.string().optional(),
    contract_number: zod_1.z.string().optional(),
    client_code: zod_1.z.string().optional(),
    offer_name: zod_1.z.string().optional(),
    period_start: zod_1.z.string(),
    period_end: zod_1.z.string(),
    issue_date: zod_1.z.string().optional(),
    due_date: zod_1.z.string().optional(),
    consumption_mc: zod_1.z.number().optional(),
    consumption_kwh: zod_1.z.number().positive(),
    pcs_kwh_per_mc: zod_1.z.number().optional(),
    meter_index_old: zod_1.z.number().optional(),
    meter_index_new: zod_1.z.number().optional(),
    meter_serial: zod_1.z.string().optional(),
    is_regularization: zod_1.z.boolean(),
    is_credit: zod_1.z.boolean(),
    price_periods: zod_1.z.array(exports.GasPricePeriodSchema),
    price_breakdown: exports.GasPriceBreakdownSchema,
    amount_without_vat: zod_1.z.number(),
    vat_amount: zod_1.z.number(),
    vat_percent: zod_1.z.number(),
    amount_with_vat: zod_1.z.number(),
    previous_balance: zod_1.z.number(),
    total_payable: zod_1.z.number(),
    penalties: zod_1.z.number()
});
exports.ParsedInvoiceSchema = zod_1.z.union([
    exports.ParsedInvoiceElectricSchema,
    exports.ParsedInvoiceGasSchema
]);
exports.AnalyzeRequestSchema = zod_1.z.union([
    exports.AnalyzeInputSchema,
    exports.ParsedInvoiceElectricSchema,
    exports.ParsedInvoiceGasSchema
]);
exports.LeadSchema = zod_1.z.object({
    name: zod_1.z.string().min(2),
    email: zod_1.z.string().email(),
    phone: zod_1.z.string().min(10),
    service_type: zod_1.z.enum(['mandat', 'consultanta', 'oferta']),
    analysis_id: zod_1.z.string().uuid().optional()
});
exports.OfferQuerySchema = zod_1.z.object({
    energy_type: exports.EnergyTypeSchema,
    region: zod_1.z.string().default('all'),
    consumption_kwh: zod_1.z.coerce.number().positive()
});
exports.UpdateUserSchema = zod_1.z.object({
    name: zod_1.z.string().min(2).optional(),
    region: zod_1.z.string().min(1).optional()
});
//# sourceMappingURL=index.js.map