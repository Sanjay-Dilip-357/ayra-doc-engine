import { Document, Paragraph, TextRun, AlignmentType } from 'docx';
import type { NormalizedData } from '../../registry.js';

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

export function generateReligionUnmarriedAffidavitHtml(data: NormalizedData): string {
  const oldName = escapeHtml(data.oldName || data.OLD_NAME || '');
  const relation = escapeHtml(data.updateRelation || data.UPDATE_RELATION || 'D/o');
  const fatherSpouseName = escapeHtml(data.fatherSpouseName || data['FATHER-SPOUSE_NAME'] || '');
  const address = escapeHtml(data.updateAddress || data.UPDATE_ADDRESS || '');
  const newName = escapeHtml(data.newName || data.NEW_NAME || oldName);
  const alphaDate = escapeHtml(data.alphaDate || data.ALPHA_DATE || '');

  return `
    <div>
      <div class="doc-title">
        AFFIDAVIT/UNDERTAKING
      </div>

      <p style="margin-bottom: 12pt; text-align: justify;">
        I, ${oldName} ${relation} ${fatherSpouseName}, R/o ${address}, do solemnly hereby declare and affirm as under:-
      </p>

      <ol style="margin-left: 20pt; padding-left: 0; margin-bottom: 18pt;">
        <li style="margin-bottom: 8pt; text-align: justify;">That I am citizen of India.</li>
        <li style="margin-bottom: 8pt; text-align: justify;">I hereby explicitly declare that I am currently SINGLE and UNMARRIED. I have never been married, and I am the legitimate daughter of ${fatherSpouseName}.</li>
        <li style="margin-bottom: 8pt; text-align: justify;">That I am unmarried/single and have never been married to anyone in India or abroad.</li>
        <li style="margin-bottom: 8pt; text-align: justify;">That now I have changed my name from ${oldName} to ${newName}.</li>
        <li style="margin-bottom: 8pt; text-align: justify;">That I in future, should be known as ${newName}.</li>
        <li style="margin-bottom: 8pt; text-align: justify;">I have changed my name only not my religion.</li>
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

export function generateReligionUnmarriedAffidavitDocx(data: NormalizedData): Document {
  const oldName = data.oldName || data.OLD_NAME || '';
  const relation = data.updateRelation || data.UPDATE_RELATION || 'D/o';
  const fatherSpouseName = data.fatherSpouseName || data['FATHER-SPOUSE_NAME'] || '';
  const address = data.updateAddress || data.UPDATE_ADDRESS || '';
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
                text: `I, ${oldName} ${relation} ${fatherSpouseName}, R/o ${address}, do solemnly hereby declare and affirm as under:-`,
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
              new TextRun({
                text: `2.\tI hereby explicitly declare that I am currently SINGLE and UNMARRIED. I have never been married, and I am the legitimate daughter of ${fatherSpouseName}.`,
                size: BODY_SIZE,
                font: FONT_FAMILY,
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 120 },
            children: [
              new TextRun({ text: '3.\tThat I am unmarried/single and have never been married to anyone in India or abroad.', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 120 },
            children: [
              new TextRun({ text: `4.\tThat now I have changed my name from ${oldName} to ${newName}.`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 120 },
            children: [
              new TextRun({ text: `5.\tThat I in future, should be known as ${newName}.`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 120 },
            children: [
              new TextRun({ text: '6.\t I have changed my name only not my religion.', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 120 },
            children: [
              new TextRun({ text: '7.\tThe title, surname, etc. in my new name belongs to the same category i.e I am not changing my category.', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 120 },
            children: [
              new TextRun({ text: '8.\tIt is my true and correct statement.', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 240 },
            children: [
              new TextRun({
                text: '9.\tThe contents of the undertaking are correct to best of knowledge and belief and nothing is concealed. I shall be fully responsible for any misrepresentation and consequences if arise in future.',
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
                text: `Verified at Bangalore on this ${alphaDate} that the contents of above affidavit are true to my knowledge and nothing have been concealed thereof.`,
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