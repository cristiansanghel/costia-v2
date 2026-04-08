import { type ParsedInvoice } from '@costia/types';
export declare function getMockInvoiceElectric(): ParsedInvoice;
export declare function getMockInvoiceGas(): ParsedInvoice;
export declare function parseInvoice(fileBuffer: Buffer, mimeType: string, filename?: string): Promise<ParsedInvoice>;
//# sourceMappingURL=ocrService.d.ts.map