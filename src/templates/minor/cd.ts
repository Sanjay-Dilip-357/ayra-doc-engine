import { Document, Paragraph, TextRun, AlignmentType } from 'docx';
import type { NormalizedData } from '../registry.js';

const FONT_FAMILY = 'Calibri';
const BODY_SIZE = 24; // 12pt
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

export function generateMinorCdHtml(data: NormalizedData): string {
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

  return `
    <div>
      <p style="margin-bottom: 18pt; text-align: justify;">
        I, ${fatherMotherName} ${relation} ${fatherSpouseName}${wifeClause}, residing at ${address}, have changed the name of my minor ${sonDaughter} ${oldName} aged ${age} years and ${heShe} shall thereafter be known as ${newName}.
      </p>

      <p style="margin-bottom: 24pt; text-align: justify;">
        It is certified that I have complied with other legal requirements in this connection.
      </p>

      <table class="layout-table" style="width: 100%; margin-top: 24pt;">
        <tr>
          <td style="width: 50%;"></td>
          <td style="width: 50%; text-align: right;">
            <strong>${fatherMotherName}</strong><br>
            [Signature of Guardian]
          </td>
        </tr>
      </table>
    </div>
  `;
}

export function generateMinorCdDocx(data: NormalizedData): Document {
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

  return new Document({
    sections: [
      {
        properties: { page: { margin: PAGE_MARGINS } },
        children: [
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 240 },
            children: [
              new TextRun({
                text: `I, ${fatherMotherName} ${relation} ${fatherSpouseName}${wifeClause}, residing at ${address}, have changed the name of my minor ${sonDaughter} ${oldName} aged ${age} years and ${heShe} shall thereafter be known as ${newName}.`,
                size: BODY_SIZE,
                font: FONT_FAMILY,
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 360 },
            children: [
              new TextRun({
                text: 'It is certified that I have complied with other legal requirements in this connection.',
                size: BODY_SIZE,
                font: FONT_FAMILY,
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.RIGHT,
            spacing: { line: LINE_SPACING, before: 240 },
            children: [
              new TextRun({ text: `${fatherMotherName}\n`, bold: true, size: BODY_SIZE, font: FONT_FAMILY }),
              new TextRun({ text: '[Signature of Guardian]', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
        ],
      },
    ],
  });
}