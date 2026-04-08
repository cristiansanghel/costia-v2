import type { AnalysisResult, AnalyzeInput, LeadInput, ParsedInvoice } from '@costia/types';

const BASE_URL = '/api';

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers: HeadersInit = { 'Content-Type': 'application/json', ...options.headers };
  const res = await fetch(`${BASE_URL}${path}`, { ...options, headers, credentials: 'include' });
  const data = await res.json();
  if (!res.ok) {
    const err = new Error(data.message ?? 'Eroare necunoscuta');
    (err as any).code = data.code ?? 'UNKNOWN';
    throw err;
  }
  return data;
}

export async function analyzeManual(input: AnalyzeInput, _token?: string): Promise<{ success: boolean; data: AnalysisResult }> {
  return request('/analysis/analyze', { method: 'POST', body: JSON.stringify(input) });
}

export async function analyzeFromInvoice(invoice: ParsedInvoice, _token?: string): Promise<{ success: boolean; data: AnalysisResult }> {
  return request('/analysis/analyze', { method: 'POST', body: JSON.stringify(invoice) });
}

export async function uploadInvoice(file: File, _token?: string): Promise<{ success: boolean; data: ParsedInvoice; warning?: string }> {
  const formData = new FormData();
  formData.append('file', file);
  const res = await fetch(`${BASE_URL}/invoices/upload`, { method: 'POST', body: formData, credentials: 'include' });
  const data = await res.json();
  if (!res.ok) { const err = new Error(data.message ?? 'Eroare upload'); throw err; }
  return data;
}

export async function uploadAndAnalyzeInvoice(file: File, _token?: string): Promise<{ success: boolean; invoice: ParsedInvoice; analysis: AnalysisResult }> {
  const formData = new FormData();
  formData.append('file', file);
  const res = await fetch(`${BASE_URL}/invoices/upload-and-analyze`, { method: 'POST', body: formData, credentials: 'include' });
  const data = await res.json();
  if (!res.ok) { const err = new Error(data.message ?? 'Eroare procesare factura'); throw err; }
  return data;
}

export async function register(data: { email: string; password: string; region: string; name?: string }): Promise<{ success: boolean; accessToken: string }> {
  return request('/auth/register', { method: 'POST', body: JSON.stringify(data) });
}

export async function login(data: { email: string; password: string }): Promise<{ success: boolean; accessToken: string }> {
  return request('/auth/login', { method: 'POST', body: JSON.stringify(data) });
}

export async function refreshToken(): Promise<{ success: boolean; accessToken: string }> {
  return request('/auth/refresh', { method: 'POST', body: JSON.stringify({}) });
}

export async function logout(): Promise<void> {
  await request('/auth/logout', { method: 'POST', body: JSON.stringify({}) });
}

export async function submitLead(data: LeadInput): Promise<{ success: boolean; message: string; leadId: string }> {
  return request('/leads', { method: 'POST', body: JSON.stringify(data) });
}
