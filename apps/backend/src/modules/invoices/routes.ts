import { Router } from 'express';
import multer from 'multer';
import { parseInvoice } from '../../services/ocrService';
import { runAnalysis } from '../../services/analysisEngine';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }
});

export const invoicesRouter = Router();

invoicesRouter.post('/upload', upload.single('file'), async (req, res, next) => {
  try {
    if (!req.file) {
      throw new Error('Fisier lipsa');
    }

    const parsed = await parseInvoice(req.file.buffer, req.file.mimetype, req.file.originalname);
    if (parsed.is_credit) {
      res.json({ parsed, warning: 'Factura de regularizare' });
      return;
    }

    res.json(parsed);
  } catch (error) {
    next(error);
  }
});

invoicesRouter.post('/upload-and-analyze', upload.single('file'), async (req, res, next) => {
  try {
    if (!req.file) {
      throw new Error('Fisier lipsa');
    }

    const parsed = await parseInvoice(req.file.buffer, req.file.mimetype, req.file.originalname);
    const analysis = await runAnalysis(parsed, req.user?.region);
    res.json({ invoice: parsed, analysis });
  } catch (error) {
    next(error);
  }
});
