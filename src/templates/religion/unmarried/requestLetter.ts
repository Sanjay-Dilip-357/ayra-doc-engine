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

export function generateReligionUnmarriedRequestLetterHtml(data: NormalizedData): string {
  const oldName = escapeHtml(data.oldName || data.OLD_NAME || '');
  const newName = escapeHtml(data.newName || data.NEW_NAME || oldName);
  const address = escapeHtml(data.updateAddress || data.UPDATE_ADDRESS || '');
  const phone = escapeHtml(data.phoneUpdate || data.PHONE_UPDATE || '');
  const email = escapeHtml(data.emailUpdate || data.EMAIL_UPDATE || '');

  return `
    <div>
      <div class="doc-title">
        REQUEST LETTER
      </div>

      <p style="margin-bottom: 14pt;">
        <strong>To</strong><br>
        <strong>The Controller of Publication</strong><br>
        <strong>Department of Publication, Civil Lines, Behind Old Vidhan Sabha,</strong><br>
        <strong>Behind Vidhan Sabha Metro Station, Delhi – 110054</strong>
      </p>

      <p style="margin-bottom: 14pt; font-weight: bold;">
        SUBJECT : REQUEST FOR CHANGE OF NAME MAJOR
      </p>

      <p style="margin-bottom: 12pt;">
        Sir,
      </p>

      <p style="margin-bottom: 12pt; text-align: justify;">
        I wish to change my name from ${oldName} to ${newName}.
      </p>

      <p style="margin-bottom: 12pt; text-align: justify;">
        I have changed my name only not my religion.
      </p>

      <p style="margin-bottom: 12pt; text-align: justify;">
        Kindly notify the same in Gazette of India (Weekly – Part IV)
      </p>

      <p style="margin-bottom: 14pt; text-align: justify;">
        I have completed all the requisite formalities in this respect.
      </p>

      <p style="margin-bottom: 14pt;">
        Thanking you.
      </p>

      <p style="margin-bottom: 24pt;">
        Yours faithfully,
      </p>

      <div style="margin-top: 24pt;">
        <p style="margin: 0 0 6pt 0;">Signature: - ______________</p>
        <p style="margin: 0 0 6pt 0;">Name :- ${oldName}</p>
        <p style="margin: 0 0 6pt 0;">Address :- ${address}.</p>
        <p style="margin: 0 0 6pt 0;">Mobile No.:-  ${phone}</p>
        <p style="margin: 0 0 6pt 0;">Email ID :- ${email}</p>
      </div>
    </div>
  `;
}

export function generateReligionUnmarriedRequestLetterDocx(data: NormalizedData): Document {
  const oldName = data.oldName || data.OLD_NAME || '';
  const newName = data.newName || data.NEW_NAME || oldName;
  const address = data.updateAddress || data.UPDATE_ADDRESS || '';
  const phone = data.phoneUpdate || data.PHONE_UPDATE || '';
  const email = data.emailUpdate || data.EMAIL_UPDATE || '';

  return new Document({
    sections: [
      {
        properties: { page: { margin: PAGE_MARGINS } },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { line: LINE_SPACING, after: 360 },
            children: [
              new TextRun({ text: 'REQUEST LETTER', bold: true, size: HEADING_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 240 },
            children: [
              new TextRun({
                text: 'To\nThe Controller of Publication\nDepartment of Publication, Civil Lines, Behind Old Vidhan Sabha,\nBehind Vidhan Sabha Metro Station, Delhi – 110054',
                bold: true,
                size: BODY_SIZE,
                font: FONT_FAMILY,
              }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 240 },
            children: [
              new TextRun({ text: 'SUBJECT : REQUEST FOR CHANGE OF NAME MAJOR', bold: true, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 180 },
            children: [
              new TextRun({ text: 'Sir,', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 180 },
            children: [
              new TextRun({ text: `I wish to change my name from ${oldName} to ${newName}.`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 180 },
            children: [
              new TextRun({ text: 'I have changed my name only not my religion.', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 180 },
            children: [
              new TextRun({ text: 'Kindly notify the same in Gazette of India (Weekly – Part IV)', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 200 },
            children: [
              new TextRun({ text: 'I have completed all the requisite formalities in this respect.', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 200 },
            children: [
              new TextRun({ text: 'Thanking you.', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 360 },
            children: [
              new TextRun({ text: 'Yours faithfully,', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 100 },
            children: [
              new TextRun({ text: 'Signature: - ______________', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 100 },
            children: [
              new TextRun({ text: `Name :- ${oldName}`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 100 },
            children: [
              new TextRun({ text: `Address :- ${address}.`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 100 },
            children: [
              new TextRun({ text: `Mobile No.:-  ${phone}`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 100 },
            children: [
              new TextRun({ text: `Email ID :- ${email}`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
        ],
      },
    ],
  });
}