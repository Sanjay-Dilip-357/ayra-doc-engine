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

export function generateMinorAffidavitHtml(data: NormalizedData): string {
  const fatherMotherName = escapeHtml(data.fatherMotherName || data['FATHER-MOTHER_NAME'] || '');
  const relation = escapeHtml(data.updateRelation || data.UPDATE_RELATION || 'S/o');
  const fatherSpouseName = escapeHtml(data.fatherSpouseName || data['FATHER-SPOUSE_NAME'] || '');
  const wifeClause = escapeHtml(getWifeClause(data));
  const address = escapeHtml(data.updateAddress || data.UPDATE_ADDRESS || '');
  const sonDaughter = escapeHtml(data.sonDaughter || data['SON-DAUGHTER'] || 'SON');
  const oldName = escapeHtml(data.oldName || data.OLD_NAME || '');
  const newName = escapeHtml(data.newName || data.NEW_NAME || oldName);
  const age = escapeHtml(data.updateAge || data.UPDATE_AGE || '');
  const heShe = escapeHtml(data.heShe || data.HE_SHE || 'HE');
  const alphaDate = escapeHtml(data.alphaDate || data.ALPHA_DATE || '');

  return `
    <div>
      <div class="doc-title">
        AFFIDAVIT/ UNDERTAKING
      </div>

      <p style="margin-bottom: 12pt; text-align: justify;">
        I, ${fatherMotherName}  ${relation} ${fatherSpouseName}${wifeClause}, residing at ${address}, do solemnly hereby declare and affirm as under: -
      </p>

      <ol style="margin-left: 20pt; padding-left: 0; margin-bottom: 18pt;">
        <li style="margin-bottom: 8pt; text-align: justify;">That I am citizen of India.</li>
        <li style="margin-bottom: 8pt; text-align: justify;">That I am the natural and lawful parent of my minor ${sonDaughter} ${oldName}</li>
        <li style="margin-bottom: 8pt; text-align: justify;">That now I have changed the name of my minor ${sonDaughter} ${oldName} aged ${age} years and ${heShe} shall thereafter be known as ${newName}.</li>
        <li style="margin-bottom: 8pt; text-align: justify;">That in future, ${heShe} should be known as ${newName}.</li>
        <li style="margin-bottom: 8pt; text-align: justify;">The reason for change of name is ASTROLOGICAL REASONS</li>
        <li style="margin-bottom: 8pt; text-align: justify;">That I undertake that this name change is not for any fraudulent or unlawful purpose</li>
        <li style="margin-bottom: 8pt; text-align: justify;">That I will be fully responsible for any consequences arising out of this name change, and we indemnify all concerned authorities from any future disputes related to the same.</li>
        <li style="margin-bottom: 8pt; text-align: justify;">That I affirm that all the facts stated above are true to the best of my knowledge and belief.</li>
      </ol>

      <table class="layout-table" style="width: 100%; margin-top: 14pt; margin-bottom: 18pt;">
        <tr>
          <td style="width: 60%;"></td>
          <td style="width: 40%; text-align: right; font-weight: bold;">
            DEPONENT
          </td>
        </tr>
      </table>

      <p style="margin-bottom: 8pt;">
        <strong>VERIFICATION:</strong><br>
        Verified at Bangalore on this ${alphaDate} that the contents of above affidavit are true to my knowledge and nothing have been concealed thereof.
      </p>

      <table class="layout-table" style="width: 100%; margin-top: 18pt;">
        <tr>
          <td style="width: 60%;"></td>
          <td style="width: 40%; text-align: right; font-weight: bold;">
            DEPONENT
          </td>
        </tr>
      </table>
    </div>
  `;
}

export function generateMinorAffidavitDocx(data: NormalizedData): Document {
  const fatherMotherName = data.fatherMotherName || data['FATHER-MOTHER_NAME'] || '';
  const relation = data.updateRelation || data.UPDATE_RELATION || 'S/o';
  const fatherSpouseName = data.fatherSpouseName || data['FATHER-SPOUSE_NAME'] || '';
  const wifeClause = getWifeClause(data);
  const address = data.updateAddress || data.UPDATE_ADDRESS || '';
  const sonDaughter = data.sonDaughter || data['SON-DAUGHTER'] || 'SON';
  const oldName = data.oldName || data.OLD_NAME || '';
  const newName = data.newName || data.NEW_NAME || oldName;
  const age = data.updateAge || data.UPDATE_AGE || '';
  const heShe = data.heShe || data.HE_SHE || 'HE';
  const alphaDate = data.alphaDate || data.ALPHA_DATE || '';

  return new Document({
    sections: [
      {
        properties: { page: { margin: PAGE_MARGINS } },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { line: LINE_SPACING, after: 280 },
            children: [
              new TextRun({ text: 'AFFIDAVIT/ UNDERTAKING', bold: true, size: HEADING_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 160 },
            children: [
              new TextRun({
                text: `I, ${fatherMotherName}  ${relation} ${fatherSpouseName}${wifeClause}, residing at ${address}, do solemnly hereby declare and affirm as under: -`,
                size: BODY_SIZE,
                font: FONT_FAMILY,
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 120 },
            children: [
              new TextRun({ text: '1.\tThat I am citizen of India.', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 120 },
            children: [
              new TextRun({ text: `2.\tThat I am the natural and lawful parent of my minor ${sonDaughter} ${oldName}`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 120 },
            children: [
              new TextRun({ text: `3.\tThat now I have changed the name of my minor ${sonDaughter} ${oldName} aged ${age} years and ${heShe} shall thereafter be known as ${newName}.`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 120 },
            children: [
              new TextRun({ text: `4.\tThat in future, ${heShe} should be known as ${newName}.`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 120 },
            children: [
              new TextRun({ text: '5.\tThe reason for change of name is ASTROLOGICAL REASONS', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 120 },
            children: [
              new TextRun({ text: '6.\tThat I undertake that this name change is not for any fraudulent or unlawful purpose', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 120 },
            children: [
              new TextRun({ text: '7.\tThat I will be fully responsible for any consequences arising out of this name change, and we indemnify all concerned authorities from any future disputes related to the same.', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 240 },
            children: [
              new TextRun({ text: '8.\tThat I affirm that all the facts stated above are true to the best of my knowledge and belief.', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.RIGHT,
            spacing: { line: LINE_SPACING, after: 240 },
            children: [
              new TextRun({ text: 'DEPONENT', bold: true, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 240 },
            children: [
              new TextRun({ text: 'VERIFICATION:\n', bold: true, size: BODY_SIZE, font: FONT_FAMILY }),
              new TextRun({ text: `Verified at Bangalore on this ${alphaDate} that the contents of above affidavit are true to my knowledge and nothing have been concealed thereof.`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.RIGHT,
            spacing: { line: LINE_SPACING, after: 120 },
            children: [
              new TextRun({ text: 'DEPONENT', bold: true, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
        ],
      },
    ],
  });
}