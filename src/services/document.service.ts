import { Packer } from 'docx';
import JSZip from 'jszip';
import { DocumentVariables, normalizeData } from '../types/document.types.js';
import { resolveTemplateSuite } from '../templates/registry.js';

export async function buildCdDocx(vars: DocumentVariables): Promise<Buffer> {
  const data = normalizeData(vars);
  const suite = resolveTemplateSuite(vars);
  const doc = suite.generateCdDocx(data);
  return Packer.toBuffer(doc);
}

export function renderCdPreviewHtml(vars: DocumentVariables): string {
  const data = normalizeData(vars);
  const suite = resolveTemplateSuite(vars);
  return suite.generateCdHtml(data);
}

export async function buildDocxZip(vars: DocumentVariables): Promise<Buffer> {
  const data = normalizeData(vars);
  const suite = resolveTemplateSuite(vars);
  const zip = new JSZip();

  const docs = suite.generateDocxBundle(data);
  for (const item of docs) {
    const buffer = await Packer.toBuffer(item.doc);
    zip.file(item.name, buffer);
  }

  return zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' });
}

export function buildPrintPreviewHtml(vars: DocumentVariables): string {
  const data = normalizeData(vars);
  const suite = resolveTemplateSuite(vars);
  const pages = suite.generatePrintPagesHtml(data);

  const bodyContent = pages
    .map((pageHtml, idx) => {
      const isLast = idx === pages.length - 1;
      return `<div class="doc-section ${isLast ? 'last-section' : 'section-break'}">${pageHtml}</div>`;
    })
    .join('\n');

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>Print Preview - ${data.newName}</title>
<style>
  @page {
    size: A4 portrait;
    margin: 72pt; /* Exactly 1.0 inch standard legal margin */
  }

  * {
    box-sizing: border-box;
  }

  body {
    font-family: 'Calibri', 'Helvetica Neue', Helvetica, Arial, sans-serif;
    font-size: 12pt;
    line-height: 1.5;
    color: #000000;
    margin: 0;
    padding: 0;
    background: #ffffff;
  }

  .doc-section {
    width: 100%;
    margin: 0;
    padding: 0;
  }

  .section-break {
    page-break-after: always;
  }

  .last-section {
    page-break-after: avoid;
  }

  .doc-title {
    font-family: 'Calibri', 'Helvetica Neue', Helvetica, Arial, sans-serif;
    font-size: 14pt;
    font-weight: bold;
    text-align: center;
    text-transform: uppercase;
    text-decoration: underline;
    margin-top: 0;
    margin-bottom: 18pt;
    line-height: 1.4;
  }

  .para {
    font-size: 12pt;
    line-height: 1.5;
    text-align: justify;
    text-justify: inter-word;
    margin-top: 0;
    margin-bottom: 12pt;
  }

  /* Table-based lists ensure zero misalignment in Dompdf */
  table.points-table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 12pt;
  }

  table.points-table td {
    vertical-align: top;
    font-size: 12pt;
    line-height: 1.5;
    padding: 2pt 0;
  }

  td.point-num {
    width: 28pt;
    text-align: left;
  }

  td.point-text {
    text-align: justify;
  }

  /* Robust 2-column signature and witness tables */
  table.signature-table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 18pt;
    margin-bottom: 12pt;
    page-break-inside: avoid;
  }

  table.signature-table td {
    vertical-align: top;
    font-size: 12pt;
    line-height: 1.5;
  }

  td.sig-left {
    width: 50%;
    text-align: left;
  }

  td.sig-right {
    width: 50%;
    text-align: right;
  }

  .verification-heading {
    margin-top: 14pt;
    margin-bottom: 8pt;
    font-size: 12pt;
    font-weight: bold;
  }
</style>
</head>
<body>
${bodyContent}
</body>
</html>`;
}

// Backward-compatibility aliases
export const buildMajorCdDocx = buildCdDocx;
export const buildMajorDocxZip = buildDocxZip;
export const buildMajorPrintPreviewHtml = buildPrintPreviewHtml;