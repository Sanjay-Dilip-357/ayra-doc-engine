// ayra-doc-engine/src/server.ts
import express, { Request, Response } from 'express';
import cors from 'cors';
import {
  buildPrintPreviewHtml,
  renderCdPreviewHtml,
  buildCdDocx,
  buildDocumentZip,
  NormalizedData
} from './templates/registry.js';

export const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

/**
 * Normalizes payload and extracts category hints from URL and body
 */
function getNormalizedPayload(req: Request, categoryFallback?: string): NormalizedData {
  const data: any = { ...(req.body || {}) };
  const category = (req.params.category || categoryFallback || data.category || '').toLowerCase();

  if (category.includes('religion')) {
    data.is_religion = true;
  } else if (category.includes('minor')) {
    data.is_minor = true;
  }

  const folder = (data.template_folder || data.template_type || data.folder || '').toLowerCase();
  if (folder.includes('religion')) {
    data.is_religion = true;
  }
  if (folder.includes('minor')) {
    data.is_minor = true;
  }
  if (folder.includes('unmarried') || data.folder_type === 'unmarried' || data.marital_status === 'unmarried') {
    data.is_unmarried = true;
  }

  return data as NormalizedData;
}

// Health Check
app.get('/', (_req: Request, res: Response) => {
  res.json({
    status: 'online',
    service: 'AYRA Document Engine',
    version: '1.0.0',
    supported_routes: [
      '/api/major/*',
      '/api/minor/*',
      '/api/religion/*',
      '/api/documents/*'
    ],
    timestamp: new Date().toISOString()
  });
});

// ============================================================================
// 1. PRINT PREVIEW (Continuous A4 HTML for Dompdf Binary PDF Rendering)
// ============================================================================
const handlePrintPreview = (category?: string) => (req: Request, res: Response) => {
  try {
    const data = getNormalizedPayload(req, category);
    const html = buildPrintPreviewHtml(data);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(html);
  } catch (err: any) {
    console.error('Error generating print preview HTML:', err);
    res.status(500).send(`<h3>Error generating preview: ${err.message}</h3>`);
  }
};

app.post('/api/major/print-preview', handlePrintPreview('major'));
app.post('/api/minor/print-preview', handlePrintPreview('minor'));
app.post('/api/religion/print-preview', handlePrintPreview('religion'));
app.post('/api/documents/print-preview', handlePrintPreview());
app.post('/api/print-preview', handlePrintPreview());
app.post('/api/:category/print-preview', (req, res) => handlePrintPreview(req.params.category)(req, res));

// ============================================================================
// 2. CD PREVIEW (HTML)
// ============================================================================
const handleCdPreview = (category?: string) => (req: Request, res: Response) => {
  try {
    const data = getNormalizedPayload(req, category);
    const cdHtml = renderCdPreviewHtml(data);
    res.json({ success: true, cd_content: cdHtml });
  } catch (err: any) {
    console.error('Error generating CD preview:', err);
    res.status(500).json({ success: false, message: err.message });
  }
};

app.post('/api/major/cd-preview', handleCdPreview('major'));
app.post('/api/minor/cd-preview', handleCdPreview('minor'));
app.post('/api/religion/cd-preview', handleCdPreview('religion'));
app.post('/api/documents/cd-preview', handleCdPreview());
app.post('/api/cd-preview', handleCdPreview());
app.post('/api/:category/cd-preview', (req, res) => handleCdPreview(req.params.category)(req, res));

// ============================================================================
// 3. DOWNLOAD SINGLE CD (.docx)
// ============================================================================
const handleDownloadCd = (category?: string) => async (req: Request, res: Response) => {
  try {
    const data = getNormalizedPayload(req, category);
    const buffer = await buildCdDocx(data);
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
    res.setHeader('Content-Disposition', 'attachment; filename=4_CD.docx');
    res.send(buffer);
  } catch (err: any) {
    console.error('Error generating CD docx:', err);
    res.status(500).json({ success: false, message: err.message });
  }
};

app.post('/api/major/download-cd', handleDownloadCd('major'));
app.post('/api/minor/download-cd', handleDownloadCd('minor'));
app.post('/api/religion/download-cd', handleDownloadCd('religion'));
app.post('/api/documents/download-cd', handleDownloadCd());
app.post('/api/download-cd', handleDownloadCd());
app.post('/api/:category/download-cd', (req, res) => handleDownloadCd(req.params.category)(req, res));

// ============================================================================
// 4. DOWNLOAD ALL DOCUMENTS (.zip)
// ============================================================================
const handleDownloadAll = (category?: string) => async (req: Request, res: Response) => {
  try {
    const data = getNormalizedPayload(req, category);
    const zipBuffer = await buildDocumentZip(data);
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', 'attachment; filename=documents.zip');
    res.send(zipBuffer);
  } catch (err: any) {
    console.error('Error creating docx zip bundle:', err);
    res.status(500).json({ success: false, message: err.message });
  }
};

app.post('/api/major/download-all', handleDownloadAll('major'));
app.post('/api/minor/download-all', handleDownloadAll('minor'));
app.post('/api/religion/download-all', handleDownloadAll('religion'));
app.post('/api/documents/download-all', handleDownloadAll());
app.post('/api/download-all', handleDownloadAll());
app.post('/api/:category/download-all', (req, res) => handleDownloadAll(req.params.category)(req, res));

// Local Development Server Listener
if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`🚀 AYRA Document Engine running locally at http://localhost:${PORT}`);
  });
}

export default app;