import type { AnalysisResult, AnalyzeInput, ParsedInvoice } from '@costia/types';
type AnalysisPayload = AnalyzeInput | ParsedInvoice;
export declare function runAnalysis(payload: AnalysisPayload, regionFallback?: string): Promise<AnalysisResult>;
export {};
//# sourceMappingURL=analysisEngine.d.ts.map