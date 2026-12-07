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

export function generateReligionAffidavitHtml(data: NormalizedData): string {
  const oldName = escapeHtml(data.oldName || data.OLD_NAME || '');
  const relation = escapeHtml(data.updateRelation || data.UPDATE_RELATION || 'S/o');
  const fatherSpouseName = escapeHtml(data.fatherSpouseName || data['FATHER-SPOUSE_NAME'] || '');
  const wifeClause = escapeHtml(getWifeClause(data));
  const address = escapeHtml(data.updateAddress || data.UPDATE_ADDRESS || '');
  const gender = escapeHtml(data.genderUpdate || data.GENDER_UPDATE || '');
  const cast = escapeHtml(data.castUpdate || data.CAST_UPDATE || '');
  const newName = escapeHtml(data.newName || data.NEW_NAME || oldName);
  const alphaDate = escapeHtml(data.alphaDate || data.ALPHA_DATE || '');

  return `
    <div>
      <div class="doc-title">
        AFFIDAVIT/UNDERTAKING
      </div>

      <p style="margin-bottom: 12pt; text-align: justify;">
        I,  ${oldName} ${relation} ${fatherSpouseName}${wifeClause}, R/o  ${address}, do solemnly hereby declare and affirm as under:-
      </p>

      <ol style="margin-left: 20pt; padding-left: 0; margin-bottom: 18pt;">
        <li style="margin-bottom: 8pt; text-align: justify;">That I am citizen of India.</li>
        <li style="margin-bottom: 8pt; text-align: justify;">l am residing at above said premises.</li>
        <li style="margin-bottom: 8pt; text-align: justify;">Gender is ${gender}</li>
        <li style="margin-bottom: 8pt; text-align: justify;">I am ${cast} by birth</li>
        <li style="margin-bottom: 8pt; text-align: justify;">That now i have changed the name from ${oldName} to ${newName}.</li>
        <li style="margin-bottom: 8pt; text-align: justify;">That in future, I should be known as ${newName}.</li>
        <li style="margin-bottom: 8pt; text-align: justify;">I have changed my name only and not my religion.</li>
        <li style="margin-bottom: 8pt; text-align: justify;">The title, surname, etc. in my new name belongs to the same category i.e I am not changing my category.</li>
        <li style="margin-bottom: 8pt; text-align: justify;">It is my true and correct statement.</li>
        <li style="margin-bottom: 8pt; text-align: justify;">The contents of the undertaking are correct to best of knowledge and belief and nothing is concealed. I shall be fully responsible for any misrepresentation and consequences if arise in future.</li>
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
        Verified at Bangalore on this ${alphaDate}  that the contents of above affidavit are true to my knowledge and nothing have been concealed thereof.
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

export function generateReligionAffidavitDocx(data: NormalizedData): Document {
  const oldName = data.oldName || data.OLD_NAME || '';
  const relation = data.updateRelation || data.UPDATE_RELATION || 'S/o';
  const fatherSpouseName = data.fatherSpouseName || data['FATHER-SPOUSE_NAME'] || '';
  const wifeClause = getWifeClause(data);
  const address = data.updateAddress || data.UPDATE_ADDRESS || '';
  const gender = data.genderUpdate || data.GENDER_UPDATE || '';
  const cast = data.castUpdate || data.CAST_UPDATE || '';
  const newName = data.newName || data.NEW_NAME || oldName;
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
              new TextRun({ text: 'AFFIDAVIT/UNDERTAKING', bold: true, size: HEADING_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 160 },
            children: [
              new TextRun({
                text: `I,  ${oldName} ${relation} ${fatherSpouseName}${wifeClause}, R/o  ${address}, do solemnly hereby declare and affirm as under:-`,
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
              new TextRun({ text: '2.\tl am residing at above said premises.', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 120 },
            children: [
              new TextRun({ text: `3.\tGender is ${gender}`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 120 },
            children: [
              new TextRun({ text: `4.\tI am ${cast} by birth`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 120 },
            children: [
              new TextRun({ text: `5.\tThat now i have changed the name from ${oldName} to ${newName}.`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 120 },
            children: [
              new TextRun({ text: `6.\tThat in future, I should be known as ${newName}.`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 120 },
            children: [
              new TextRun({ text: '7.\tI have changed my name only and not my religion.', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 120 },
            children: [
              new TextRun({ text: '8.\tThe title, surname, etc. in my new name belongs to the same category i.e I am not changing my category.', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 120 },
            children: [
              new TextRun({ text: '9.\tIt is my true and correct statement.', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 240 },
            children: [
              new TextRun({
                text: '10.\tThe contents of the undertaking are correct to best of knowledge and belief and nothing is concealed. I shall be fully responsible for any misrepresentation and consequences if arise in future.',
                size: BODY_SIZE,
                font: FONT_FAMILY,
              }),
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
              new TextRun({
                text: `Verified at Bangalore on this ${alphaDate}  that the contents of above affidavit are true to my knowledge and nothing have been concealed thereof.`,
                size: BODY_SIZE,
                font: FONT_FAMILY,
              }),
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