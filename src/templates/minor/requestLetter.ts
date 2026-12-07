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

export function generateMinorRequestLetterHtml(data: NormalizedData): string {
  const fatherMotherName = escapeHtml(data.fatherMotherName || data['FATHER-MOTHER_NAME'] || '');
  const sonDaughter = escapeHtml(data.sonDaughter || data['SON-DAUGHTER'] || 'SON');
  const oldName = escapeHtml(data.oldName || data.OLD_NAME || '');
  const newName = escapeHtml(data.newName || data.NEW_NAME || oldName);
  const address = escapeHtml(data.updateAddress || data.UPDATE_ADDRESS || '');
  const phone = escapeHtml(data.phoneUpdate || data.PHONE_UPDATE || '');
  const email = escapeHtml(data.emailUpdate || data.EMAIL_UPDATE || '');
  const numDate = escapeHtml(data.numDate || data.NUM_DATE || '');

  return `
    <div>
      <div class="doc-title">
        REQUEST LETTER
      </div>

      <p style="margin-bottom: 14pt;">
        <strong>TO,</strong><br>
        <strong>THE CONTROLLER OF PUBLICATION, DEPARTMENT OF PUBLICATION, CIVIL LINES, BEHIND OLD VIDHAN SABHA,</strong><br>
        <strong>NEAR VIDHAN SABHA METRO STATION, DELHI-110054.</strong>
      </p>

      <p style="margin-bottom: 14pt; font-weight: bold;">
        SUBJECT: REQUEST FOR CHANGE OF NAME (MINOR)
      </p>

      <p style="margin-bottom: 12pt;">
        Respected Sir/Madam,
      </p>

      <p style="margin-bottom: 12pt; text-align: justify;">
        I wish to publish name change my minor ${sonDaughter} ${oldName} to ${newName}
      </p>

      <p style="margin-bottom: 12pt; text-align: justify;">
        Kindly notify the same in Gazette of India (Weekly- Part IV).
      </p>

      <p style="margin-bottom: 12pt; text-align: justify;">
        I have completed all the requisite formalities in this respect.
      </p>

      <p style="margin-bottom: 24pt; text-align: justify;">
        All the required documents and the CD are attached with this letter.
      </p>

      <div style="margin-top: 24pt;">
        <p style="margin: 0 0 6pt 0;">Signature of the Applicant:-________________</p>
        <p style="margin: 0 0 6pt 0;">Name of the Applicant: - ${fatherMotherName}</p>
        <p style="margin: 0 0 6pt 0;">Address of the Applicant:- ${address}.</p>
        <p style="margin: 0 0 6pt 0;">Mobile Number: - ${phone}</p>
        <p style="margin: 0 0 6pt 0;">E-mail ID: - ${email}</p>
        <p style="margin: 0 0 6pt 0;">Date of Submission: - ${numDate}</p>
      </div>
    </div>
  `;
}

export function generateMinorRequestLetterDocx(data: NormalizedData): Document {
  const fatherMotherName = data.fatherMotherName || data['FATHER-MOTHER_NAME'] || '';
  const sonDaughter = data.sonDaughter || data['SON-DAUGHTER'] || 'SON';
  const oldName = data.oldName || data.OLD_NAME || '';
  const newName = data.newName || data.NEW_NAME || oldName;
  const address = data.updateAddress || data.UPDATE_ADDRESS || '';
  const phone = data.phoneUpdate || data.PHONE_UPDATE || '';
  const email = data.emailUpdate || data.EMAIL_UPDATE || '';
  const numDate = data.numDate || data.NUM_DATE || '';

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
                text: 'TO,\nTHE CONTROLLER OF PUBLICATION, DEPARTMENT OF PUBLICATION, CIVIL LINES, BEHIND OLD VIDHAN SABHA,\nNEAR VIDHAN SABHA METRO STATION, DELHI-110054.',
                bold: true,
                size: BODY_SIZE,
                font: FONT_FAMILY,
              }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 240 },
            children: [
              new TextRun({ text: 'SUBJECT: REQUEST FOR CHANGE OF NAME (MINOR)', bold: true, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 180 },
            children: [
              new TextRun({ text: 'Respected Sir/Madam,', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 180 },
            children: [
              new TextRun({
                text: `I wish to publish name change my minor ${sonDaughter} ${oldName} to ${newName}`,
                size: BODY_SIZE,
                font: FONT_FAMILY,
              }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 180 },
            children: [
              new TextRun({ text: 'Kindly notify the same in Gazette of India (Weekly- Part IV).', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 180 },
            children: [
              new TextRun({ text: 'I have completed all the requisite formalities in this respect.', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 360 },
            children: [
              new TextRun({ text: 'All the required documents and the CD are attached with this letter.', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 100 },
            children: [
              new TextRun({ text: 'Signature of the Applicant:-________________', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 100 },
            children: [
              new TextRun({ text: `Name of the Applicant: - ${fatherMotherName}`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 100 },
            children: [
              new TextRun({ text: `Address of the Applicant:- ${address}.`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 100 },
            children: [
              new TextRun({ text: `Mobile Number: - ${phone}`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 100 },
            children: [
              new TextRun({ text: `E-mail ID: - ${email}`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 100 },
            children: [
              new TextRun({ text: `Date of Submission: - ${numDate}`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
        ],
      },
    ],
  });
}