import { z } from 'zod';

export const EnergyTypeSchema = z.enum(['electric', 'gas']);
export type EnergyType = z.infer<typeof EnergyTypeSchema>;

export const RegisterSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  region: z.string().min(1),
  name: z.string().min(2).optional()
});

export const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

export type RegisterInput = z.infer<typeof RegisterSchema>;
export type LoginInput = z.infer<typeof LoginSchema>;

export interface AuthUser {
  userId: string;
  email: string;
  region: string;
  name?: string;
}

export const AnalyzeInputSchema = z.object({
  energy_type: EnergyTypeSchema,
  consumption_kwh: z.number().positive(),
  total_cost: z.number(),
  region: z.string().optional()
});

export type AnalyzeInput = z.infer<typeof AnalyzeInputSchema>;

export const ElectricPriceBreakdownSchema = z.object({
  distribution: z.number(),
  system_services: z.number(),
  tg: z.number(),
  tl: z.number(),
  cogenerare: z.number(),
  cfd: z.number(),
  green_certificates: z.number(),
  excise: z.number()
});

export const GasPricePeriodSchema = z.object({
  period_start: z.string(),
  period_end: z.string(),
  price_per_kwh: z.number(),
  amount_without_vat: z.number(),
  vat_amount: z.number(),
  amount_with_vat: z.number()
});

export const GasPriceBreakdownSchema = z.object({
  furnizare_lei_mwh: z.number(),
  distributie_lei_mwh: z.number(),
  transport_lei_mwh: z.number(),
  inmagazinare_lei_mwh: z.number(),
  achizitie_lei_mwh: z.number()
});

export type ElectricPriceBreakdown = z.infer<typeof ElectricPriceBreakdownSchema>;
export type GasPricePeriod = z.infer<typeof GasPricePeriodSchema>;
export type GasPriceBreakdown = z.infer<typeof GasPriceBreakdownSchema>;

export const ParsedInvoiceElectricSchema = z.object({
  energy_type: z.literal('electric'),
  supplier_name: z.string(),
  invoice_number: z.string(),
  invoice_series: z.string().optional(),
  contract_number: z.string().optional(),
  client_code: z.string().optional(),
  offer_name: z.string().optional(),
  period_start: z.string(),
  period_end: z.string(),
  issue_date: z.string().optional(),
  due_date: z.string().optional(),
  consumption_kwh: z.number().positive(),
  meter_index_old: z.number().optional(),
  meter_index_new: z.number().optional(),
  meter_serial: z.string().optional(),
  energy_price_per_kwh: z.number().optional(),
  final_price_per_kwh: z.number().positive(),
  price_breakdown: ElectricPriceBreakdownSchema,
  amount_without_vat: z.number(),
  vat_amount: z.number(),
  vat_percent: z.number(),
  penalties: z.number(),
  amount_with_vat: z.number(),
  previous_balance: z.number(),
  total_payable: z.number(),
  is_regularization: z.boolean(),
  is_credit: z.boolean()
});

export const ParsedInvoiceGasSchema = z.object({
  energy_type: z.literal('gas'),
  supplier_name: z.string(),
  invoice_number: z.string(),
  invoice_series: z.string().optional(),
  contract_number: z.string().optional(),
  client_code: z.string().optional(),
  offer_name: z.string().optional(),
  period_start: z.string(),
  period_end: z.string(),
  issue_date: z.string().optional(),
  due_date: z.string().optional(),
  consumption_mc: z.number().optional(),
  consumption_kwh: z.number().positive(),
  pcs_kwh_per_mc: z.number().optional(),
  meter_index_old: z.number().optional(),
  meter_index_new: z.number().optional(),
  meter_serial: z.string().optional(),
  is_regularization: z.boolean(),
  is_credit: z.boolean(),
  price_periods: z.array(GasPricePeriodSchema),
  price_breakdown: GasPriceBreakdownSchema,
  amount_without_vat: z.number(),
  vat_amount: z.number(),
  vat_percent: z.number(),
  amount_with_vat: z.number(),
  previous_balance: z.number(),
  total_payable: z.number(),
  penalties: z.number()
});

export type ParsedInvoiceElectric = z.infer<typeof ParsedInvoiceElectricSchema>;
export type ParsedInvoiceGas = z.infer<typeof ParsedInvoiceGasSchema>;
export type ParsedInvoice = ParsedInvoiceElectric | ParsedInvoiceGas;

export const ParsedInvoiceSchema = z.union([
  ParsedInvoiceElectricSchema,
  ParsedInvoiceGasSchema
]);

export const AnalyzeRequestSchema = z.union([
  AnalyzeInputSchema,
  ParsedInvoiceElectricSchema,
  ParsedInvoiceGasSchema
]);

export interface Offer {
  id: string;
  supplier_name: string;
  offer_name: string;
  energy_type: EnergyType;
  final_price_per_kwh: number;
  subscription_fee: number;
  monthly_cost: number;
  annual_cost: number;
  contract_length: number;
  region: string;
}

export interface AnalysisResult {
  energy_type: EnergyType;
  consumption_kwh: number;
  effective_price_per_kwh: number;
  total_cost: number;
  is_credit: boolean;
  best_offer: Offer;
  current_monthly_cost: number;
  best_monthly_cost: number;
  annual_savings: number;
  ranked_offers: Offer[];
  invoice_breakdown?: ElectricPriceBreakdown | GasPriceBreakdown;
  market_average_price: number;
  percentage_difference: number;
}

export const LeadSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10),
  service_type: z.enum(['mandat', 'consultanta', 'oferta']),
  analysis_id: z.string().uuid().optional()
});

export type LeadInput = z.infer<typeof LeadSchema>;

export type PlanType = 'free' | 'pro' | 'enterprise';

export interface PricingPlan {
  id: PlanType;
  name: string;
  price_ron: number;
  features: string[];
  cta: string;
}

export const OfferQuerySchema = z.object({
  energy_type: EnergyTypeSchema,
  region: z.string().default('all'),
  consumption_kwh: z.coerce.number().positive()
});

export const UpdateUserSchema = z.object({
  name: z.string().min(2).optional(),
  region: z.string().min(1).optional()
});

export type OfferQuery = z.infer<typeof OfferQuerySchema>;
export type UpdateUserInput = z.infer<typeof UpdateUserSchema>;
