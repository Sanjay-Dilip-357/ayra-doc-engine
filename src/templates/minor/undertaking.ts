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

export function generateMinorUndertakingHtml(data: NormalizedData): string {
  const fatherMotherName = escapeHtml(data.fatherMotherName || data['FATHER-MOTHER_NAME'] || '');
  const relation = escapeHtml(data.updateRelation || data.UPDATE_RELATION || 'S/o');
  const fatherSpouseName = escapeHtml(data.fatherSpouseName || data['FATHER-SPOUSE_NAME'] || '');
  const wifeClause = escapeHtml(getWifeClause(data));
  const address = escapeHtml(data.updateAddress || data.UPDATE_ADDRESS || '');
  const phone = escapeHtml(data.phoneUpdate || data.PHONE_UPDATE || '');
  const email = escapeHtml(data.emailUpdate || data.EMAIL_UPDATE || '');
  const numDate = escapeHtml(data.numDate || data.NUM_DATE || '');

  return `
    <div>
      <div class="doc-title">
        DECLARATION/ UNDERTAKING REGARDING THE GENUINENESS OF DOCUMENTS AND PARTICULARS FURNISHED WITH THE APPLICATION FOR PUBLICATION IN THE GAZETTE OF INDIA
      </div>

      <p style="margin-bottom: 8pt; text-align: justify;">
        I, ${fatherMotherName}  ${relation} ${fatherSpouseName}${wifeClause} residing at ${address},
      </p>

      <p style="margin-bottom: 12pt; font-weight: bold;">
        Marital status Married declare that:-
      </p>

      <ol style="margin-left: 20pt; padding-left: 0; margin-bottom: 18pt;">
        <li style="margin-bottom: 8pt; text-align: justify;">
          The information and documents furnished by me in connection with my application for publication in the Gazette of India are genuine, true, complete and correct. I understand that furnishing any false, forged, fabricated, invalid or incorrect document or information may result in withholding or cancellation of the proposed/earlier Gazette publication and may also attract legal action under the applicable rules. I will be solely responsible for the genuineness, validity and correctness of the documents and particulars furnished by me.
        </li>
        <li style="margin-bottom: 8pt; text-align: justify;">
          If any document or particulars furnished by me to the Department at any stage are found to be false, forged, invalid, incorrect, or otherwise not in order, the processing or publication of my request may be withheld or canceled, and the Department of Publication shall be at liberty to refer the matter for appropriate legal action against me.
        </li>
        <li style="margin-bottom: 8pt; text-align: justify;">
          I hereby give my consent for the verification of the documents submitted and the particulars furnished by me from the concerned/respective issuing authority or any other competent authority, as may be deemed necessary by the Department of Publication.
        </li>
        <li style="margin-bottom: 8pt; text-align: justify;">
          I further agree that my case may be withheld until receipt of the verification report from the concerned/respective issuing authority and may be forwarded for publication in the Gazette of India only after receipt of the verification reports from the concerned verifying authorities.
        </li>
      </ol>

      <div style="margin-top: 18pt;">
        <p style="margin: 0 0 4pt 0;">Signature: - ______________</p>
        <p style="margin: 0 0 4pt 0;">Name :- ${fatherMotherName}</p>
        <p style="margin: 0 0 4pt 0;">Fathers/Spouse Name:- ${fatherSpouseName}</p>
        <p style="margin: 0 0 4pt 0;">Address :- ${address}.</p>
        <p style="margin: 0 0 4pt 0;">Mobile No. :- ${phone}</p>
        <p style="margin: 0 0 4pt 0;">Email ID :- ${email}</p>
        <p style="margin: 0 0 4pt 0;">Date :- ${numDate}</p>
      </div>
    </div>
  `;
}

export function generateMinorUndertakingDocx(data: NormalizedData): Document {
  const fatherMotherName = data.fatherMotherName || data['FATHER-MOTHER_NAME'] || '';
  const relation = data.updateRelation || data.UPDATE_RELATION || 'S/o';
  const fatherSpouseName = data.fatherSpouseName || data['FATHER-SPOUSE_NAME'] || '';
  const wifeClause = getWifeClause(data);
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
            spacing: { line: LINE_SPACING, after: 280 },
            children: [
              new TextRun({
                text: 'DECLARATION/ UNDERTAKING REGARDING THE GENUINENESS OF DOCUMENTS AND PARTICULARS FURNISHED WITH THE APPLICATION FOR PUBLICATION IN THE GAZETTE OF INDIA',
                bold: true,
                size: HEADING_SIZE,
                font: FONT_FAMILY,
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 120 },
            children: [
              new TextRun({
                text: `I, ${fatherMotherName}  ${relation} ${fatherSpouseName}${wifeClause}  residing at ${address},`,
                size: BODY_SIZE,
                font: FONT_FAMILY,
              }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 140 },
            children: [
              new TextRun({ text: 'Marital status Married declare that:-', bold: true, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 120 },
            children: [
              new TextRun({
                text: '1.\tThe information and documents furnished by me in connection with my application for publication in the Gazette of India are genuine, true, complete and correct. I understand that furnishing any false, forged, fabricated, invalid or incorrect document or information may result in withholding or cancellation of the proposed/earlier Gazette publication and may also attract legal action under the applicable rules. I will be solely responsible for the genuineness, validity and correctness of the documents and particulars furnished by me.',
                size: BODY_SIZE,
                font: FONT_FAMILY,
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 120 },
            children: [
              new TextRun({
                text: '2.\tIf any document or particulars furnished by me to the Department at any stage are found to be false, forged, invalid, incorrect, or otherwise not in order, the processing or publication of my request may be withheld or canceled, and the Department of Publication shall be at liberty to refer the matter for appropriate legal action against me.',
                size: BODY_SIZE,
                font: FONT_FAMILY,
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 120 },
            children: [
              new TextRun({
                text: '3.\tI hereby give my consent for the verification of the documents submitted and the particulars furnished by me from the concerned/respective issuing authority or any other competent authority, as may be deemed necessary by the Department of Publication.',
                size: BODY_SIZE,
                font: FONT_FAMILY,
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 240 },
            children: [
              new TextRun({
                text: '4.\tI further agree that my case may be withheld until receipt of the verification report from the concerned/respective issuing authority and may be forwarded for publication in the Gazette of India only after receipt of the verification reports from the concerned verifying authorities.',
                size: BODY_SIZE,
                font: FONT_FAMILY,
              }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 80 },
            children: [
              new TextRun({ text: 'Signature: - ______________', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 80 },
            children: [
              new TextRun({ text: `Name :- ${fatherMotherName}`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 80 },
            children: [
              new TextRun({ text: `Fathers/Spouse Name:- ${fatherSpouseName}`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 80 },
            children: [
              new TextRun({ text: `Address :- ${address}.`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 80 },
            children: [
              new TextRun({ text: `Mobile No. :- ${phone}`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 80 },
            children: [
              new TextRun({ text: `Email ID :- ${email}`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 80 },
            children: [
              new TextRun({ text: `Date :- ${numDate}`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
        ],
      },
    ],
  });
}