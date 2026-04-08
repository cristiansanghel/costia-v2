"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ocrService_1 = require("../services/ocrService");
describe('ocrService', () => {
    it('parseInvoice(buf, pdf, factura_gaz.pdf) -> gas invoice', async () => {
        const invoice = await (0, ocrService_1.parseInvoice)(Buffer.from('demo'), 'application/pdf', 'factura_gaz.pdf');
        expect(invoice.energy_type).toBe('gas');
    });
    it('parseInvoice(buf, pdf, factura_electrica.pdf) -> electric invoice', async () => {
        const invoice = await (0, ocrService_1.parseInvoice)(Buffer.from('demo'), 'application/pdf', 'factura_electrica.pdf');
        expect(invoice.energy_type).toBe('electric');
    });
    it('parseInvoice(emptyBuf, pdf) -> OCR_FAILED', async () => {
        await expect((0, ocrService_1.parseInvoice)(Buffer.alloc(0), 'application/pdf')).rejects.toMatchObject({
            code: 'OCR_FAILED'
        });
    });
    it('parseInvoice(buf, text/plain) -> OCR_FAILED', async () => {
        await expect((0, ocrService_1.parseInvoice)(Buffer.from('demo'), 'text/plain')).rejects.toMatchObject({
            code: 'OCR_FAILED'
        });
    });
});
//# sourceMappingURL=ocrService.test.js.map