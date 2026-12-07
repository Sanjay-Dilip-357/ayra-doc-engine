import { Document, Paragraph, TextRun, AlignmentType } from 'docx';
import type { NormalizedData } from '../registry.js';

const FONT_FAMILY = 'Calibri';
const HEADING_SIZE = 28; // 14pt
const BODY_SIZE = 24;    // 12pt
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

function getWifeClause(data: NormalizedData): string {
  if (data.wifeOf && data.spouseName1) {
    return ` ${data.wifeOf} ${data.spouseName1}`;
  }
  if (data['WIFE_OF SPOUSE_NAME1']) {
    return ` ${data['WIFE_OF SPOUSE_NAME1']}`.trimEnd();
  }
  return '';
}

export function generateMinorCdCertificateHtml(data: NormalizedData): string {
  const fatherMotherName = escapeHtml(data.fatherMotherName || data['FATHER-MOTHER_NAME'] || '');
  const relation = escapeHtml(data.updateRelation || data.UPDATE_RELATION || 'S/o');
  const fatherSpouseName = escapeHtml(data.fatherSpouseName || data['FATHER-SPOUSE_NAME'] || '');
  const wifeClause = escapeHtml(getWifeClause(data));
  const address = escapeHtml(data.updateAddress || data.UPDATE_ADDRESS || '');

  return `
    <div>
      <div class="doc-title">
        CD  CERTIFICATE
      </div>

      <p style="margin-bottom: 12pt; font-weight: bold;">
        This is to certified that : -
      </p>

      <p style="margin-bottom: 12pt; text-align: justify;">
        I, ${fatherMotherName} ${relation} ${fatherSpouseName}${wifeClause}, residing at ${address}, do solemnly hereby declare and affirm as under: -
      </p>

      <ol style="margin-left: 20pt; padding-left: 0; margin-bottom: 30pt;">
        <li style="margin-bottom: 8pt; text-align: justify;">That the matter in the CD and the hard copy is same and I am responsible for any mismatch.</li>
        <li style="margin-bottom: 8pt; text-align: justify;">That I am responsible for quality of CD.</li>
        <li style="margin-bottom: 8pt; text-align: justify;">That the CD in MS Word format.</li>
        <li style="margin-bottom: 8pt; text-align: justify;">That the above statement is true and correct.</li>
      </ol>

      <table class="layout-table" style="width: 100%; margin-top: 40pt;">
        <tr>
          <td style="width: 50%;"></td>
          <td style="width: 50%; text-align: right; font-weight: bold;">
            Signature Of Applicant
          </td>
        </tr>
      </table>
    </div>
  `;
}

export function generateMinorCdCertificateDocx(data: NormalizedData): Document {
  const fatherMotherName = data.fatherMotherName || data['FATHER-MOTHER_NAME'] || '';
  const relation = data.updateRelation || data.UPDATE_RELATION || 'S/o';
  const fatherSpouseName = data.fatherSpouseName || data['FATHER-SPOUSE_NAME'] || '';
  const wifeClause = getWifeClause(data);
  const address = data.updateAddress || data.UPDATE_ADDRESS || '';

  return new Document({
    sections: [
      {
        properties: { page: { margin: PAGE_MARGINS } },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { line: LINE_SPACING, after: 280 },
            children: [
              new TextRun({ text: 'CD  CERTIFICATE', bold: true, size: HEADING_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 160 },
            children: [
              new TextRun({ text: 'This is to certified that : -', bold: true, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 160 },
            children: [
              new TextRun({
                text: `I, ${fatherMotherName} ${relation} ${fatherSpouseName}${wifeClause}, residing at ${address}, do solemnly hereby declare and affirm as under: -`,
                size: BODY_SIZE,
                font: FONT_FAMILY,
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 120 },
            children: [
              new TextRun({ text: '1.\tThat the matter in the CD and the hard copy is same and I am responsible for any mismatch.', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 120 },
            children: [
              new TextRun({ text: '2.\tThat I am responsible for quality of CD.', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 120 },
            children: [
              new TextRun({ text: '3.\tThat the CD in MS Word format.', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 360 },
            children: [
              new TextRun({ text: '4.\tThat the above statement is true and correct.', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.RIGHT,
            spacing: { line: LINE_SPACING, before: 360 },
            children: [
              new TextRun({ text: 'Signature Of Applicant', bold: true, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
        ],
      },
    ],
  });
}