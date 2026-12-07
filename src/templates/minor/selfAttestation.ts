import { Document, Paragraph, TextRun } from 'docx';
import type { NormalizedData } from '../registry.js';

const FONT_FAMILY = 'Calibri';
const HEADING_SIZE = 28; // 14pt
const LINE_SPACING = 360; // 1.5 line spacing
const PAGE_MARGINS = { top: 1440, right: 1440, bottom: 1440, left: 1440 };

function escapeHtml(text: string): string {
  return (text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function generateMinorSelfAttestationHtml(data: NormalizedData): string {
  const fatherMotherName = escapeHtml(data.fatherMotherName || data['FATHER-MOTHER_NAME'] || '');
  const oldName = escapeHtml(data.oldName || data.OLD_NAME || '');

  return `
    <div>
      <div style="height: 140pt;"></div>
      <p style="font-weight: bold; font-size: 14pt; margin-bottom: 260pt; text-align: left;">
        GUARDIAN NAME: ${fatherMotherName}
      </p>
      <p style="font-weight: bold; font-size: 14pt; text-align: left;">
        CHILD NAME: ${oldName}
      </p>
    </div>
  `;
}

export function generateMinorSelfAttestationDocx(data: NormalizedData): Document {
  const fatherMotherName = data.fatherMotherName || data['FATHER-MOTHER_NAME'] || '';
  const oldName = data.oldName || data.OLD_NAME || '';

  return new Document({
    sections: [
      {
        properties: { page: { margin: PAGE_MARGINS } },
        children: [
          new Paragraph({
            spacing: { line: LINE_SPACING, before: 2400, after: 4800 },
            children: [
              new TextRun({
                text: `GUARDIAN NAME: ${fatherMotherName}`,
                bold: true,
                size: HEADING_SIZE,
                font: FONT_FAMILY,
              }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, before: 2400 },
            children: [
              new TextRun({
                text: `CHILD NAME: ${oldName}`,
                bold: true,
                size: HEADING_SIZE,
                font: FONT_FAMILY,
              }),
            ],
          }),
        ],
      },
    ],
  });
}