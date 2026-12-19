// src/utils/docx.helpers.ts

import { Paragraph, TextRun, AlignmentType, UnderlineType, convertInchesToTwip } from 'docx';

export const FONT_FAMILY = 'Calibri';
export const HEADING_SIZE = 28; // 14pt in half-points
export const BODY_SIZE = 24;    // 12pt in half-points

export const PAGE_PROPERTIES = {
  page: {
    margin: {
      top: convertInchesToTwip(1),
      bottom: convertInchesToTwip(1),
      left: convertInchesToTwip(1),
      right: convertInchesToTwip(1),
    },
  },
};

export function createTitle(text: string): Paragraph {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 360 },
    children: [
      new TextRun({
        text,
        font: FONT_FAMILY,
        size: HEADING_SIZE,
        bold: true,
        underline: { type: UnderlineType.SINGLE },
      }),
    ],
  });
}

export function createLegalPara(runs: (TextRun | string)[]): Paragraph {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: { after: 200, line: 360 }, // 1.5 line height
    children: runs.map((r) =>
      typeof r === 'string'
        ? new TextRun({ text: r, font: FONT_FAMILY, size: BODY_SIZE })
        : r
    ),
  });
}

export function escapeHtml(str: string): string {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Wraps generated HTML sections into a Dompdf-safe A4 document.
 * Eliminates blank pages, enforces 1-inch margins, 1.5 line spacing, and Calibri typography.
 */
export function wrapPrintHtml(pagesHtml: string[]): string {
  // Join pages with page-break-after on all pages EXCEPT the last one
  const bodyContent = pagesHtml
    .map((page, idx) => {
      const isLast = idx === pagesHtml.length - 1;
      return `<div class="doc-page ${isLast ? 'doc-page-last' : 'doc-page-break'}">${page}</div>`;
    })
    .join('\n');

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  @page {
    size: A4 portrait;
    margin: 72pt; /* Exactly 1 inch margin */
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

  .doc-page {
    width: 100%;
    margin: 0;
    padding: 0;
  }

  .doc-page-break {
    page-break-after: always;
  }

  .doc-page-last {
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

  /* Table-based lists prevent Dompdf indentation bugs */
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
    font-weight: normal;
  }

  td.point-text {
    text-align: justify;
    text-justify: inter-word;
  }

  /* Two-column layout for signature blocks & verification */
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