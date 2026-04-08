import { create } from 'zustand';
import type { AnalysisResult, ParsedInvoice } from '@costia/types';

interface AnalysisState {
  consumption_kwh: number | null;
  total_cost: number | null;
  energy_type: 'electric' | 'gas';
  region: string;
  parsedInvoice: ParsedInvoice | null;
  invoiceWarning: string | null;
  result: AnalysisResult | null;
  isLoading: boolean;
  error: string | null;
  step: 'input' | 'result' | 'conversion';
  setInput: (value: Partial<Pick<AnalysisState, 'consumption_kwh' | 'total_cost' | 'energy_type' | 'region'>>) => void;
  setParsedInvoice: (invoice: ParsedInvoice | null, warning?: string | null) => void;
  setResult: (result: AnalysisResult | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setStep: (step: AnalysisState['step']) => void;
  reset: () => void;
}

const initialState = {
  consumption_kwh: null,
  total_cost: null,
  energy_type: 'electric' as const,
  region: 'all',
  parsedInvoice: null,
  invoiceWarning: null,
  result: null,
  isLoading: false,
  error: null,
  step: 'input' as const
};

export const useAnalysisStore = create<AnalysisState>((set) => ({
  ...initialState,
  setInput: (value) => set((state) => ({ ...state, ...value })),
  setParsedInvoice: (parsedInvoice, warning) => set({ parsedInvoice, invoiceWarning: warning ?? null }),
  setResult: (result) => set({ result }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  setStep: (step) => set({ step }),
  reset: () => set(initialState)
}));
