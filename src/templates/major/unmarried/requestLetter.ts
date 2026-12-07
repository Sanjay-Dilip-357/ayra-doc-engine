// src/templates/major/unmarried/requestLetter.ts
import { Document, Paragraph, TextRun, AlignmentType } from 'docx';
import { NormalizedData } from '../../registry.js';

const FONT = 'Calibri';
const HEADING_SIZE = 28;
const BODY_SIZE = 24;
const LINE_SPACING = 360;

export function generateUnmarriedRequestLetterDocx(data: NormalizedData): Document {
  return new Document({
    sections: [
      {
        properties: {
          page: {
            margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
          }
        },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { line: LINE_SPACING, after: 360 },
            children: [
              new TextRun({
                text: 'REQUEST LETTER',
                font: FONT,
                size: HEADING_SIZE,
                bold: true,
                underline: {}
              })
            ]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 0 },
            children: [new TextRun({ text: 'To', font: FONT, size: BODY_SIZE })]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 0 },
            children: [new TextRun({ text: 'The Controller of Publication', font: FONT, size: BODY_SIZE })]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 0 },
            children: [new TextRun({ text: 'Department of Publication, Civil Lines, Behind Old Vidhan Sabha,', font: FONT, size: BODY_SIZE })]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 240 },
            children: [new TextRun({ text: 'Behind Vidhan Sabha Metro Station, Delhi – 110054', font: FONT, size: BODY_SIZE })]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 240 },
            children: [
              new TextRun({ text: 'SUBJECT : REQUEST FOR CHANGE OF NAME MAJOR', font: FONT, size: BODY_SIZE, bold: true })
            ]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 180 },
            children: [new TextRun({ text: 'Sir,', font: FONT, size: BODY_SIZE })]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 140 },
            children: [
              new TextRun({
                text: `I wish to change my name from ${data.oldName} to ${data.newName}`,
                font: FONT,
                size: BODY_SIZE
              })
            ]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 140 },
            children: [
              new TextRun({
                text: 'Kindly notify the same in Gazette of India (Weekly – Part IV)',
                font: FONT,
                size: BODY_SIZE
              })
            ]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 200 },
            children: [
              new TextRun({
                text: 'I have completed all the requisite formalities in this respect.',
                font: FONT,
                size: BODY_SIZE
              })
            ]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 140 },
            children: [new TextRun({ text: 'Thanking you.', font: FONT, size: BODY_SIZE })]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 280 },
            children: [new TextRun({ text: 'Yours faithfully,', font: FONT, size: BODY_SIZE })]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 100 },
            children: [new TextRun({ text: 'Signature: - ______________', font: FONT, size: BODY_SIZE })]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 100 },
            children: [new TextRun({ text: `Name :- ${data.oldName}`, font: FONT, size: BODY_SIZE })]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 100 },
            children: [new TextRun({ text: `Address :- ${data.updateAddress}.`, font: FONT, size: BODY_SIZE })]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 100 },
            children: [new TextRun({ text: `Mobile No. :- ${data.phoneUpdate}`, font: FONT, size: BODY_SIZE })]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 0 },
            children: [new TextRun({ text: `Email ID :- ${data.emailUpdate}`, font: FONT, size: BODY_SIZE })]
          })
        ]
      }
    ]
  });
}

export function generateUnmarriedRequestLetterHtml(data: NormalizedData): string {
  return `
    <div class="doc-title">REQUEST LETTER</div>
    <p style="margin-bottom: 2pt;">To</p>
    <p style="margin-bottom: 2pt;">The Controller of Publication</p>
    <p style="margin-bottom: 2pt;">Department of Publication, Civil Lines, Behind Old Vidhan Sabha,</p>
    <p style="margin-bottom: 14pt;">Behind Vidhan Sabha Metro Station, Delhi – 110054</p>
    
    <p class="bold" style="margin-bottom: 14pt;">SUBJECT : REQUEST FOR CHANGE OF NAME MAJOR</p>
    
    <p style="margin-bottom: 10pt;">Sir,</p>
    <p style="margin-bottom: 8pt;">I wish to change my name from ${data.oldName} to ${data.newName}</p>
    <p style="margin-bottom: 8pt;">Kindly notify the same in Gazette of India (Weekly – Part IV)</p>
    <p style="margin-bottom: 12pt;">I have completed all the requisite formalities in this respect.</p>
    <p style="margin-bottom: 8pt;">Thanking you.</p>
    <p style="margin-bottom: 16pt;">Yours faithfully,</p>
    
    <p style="margin-bottom: 6pt;">Signature: - ______________</p>
    <p style="margin-bottom: 6pt;">Name :- ${data.oldName}</p>
    <p style="margin-bottom: 6pt;">Address :- ${data.updateAddress}.</p>
    <p style="margin-bottom: 6pt;">Mobile No. :- ${data.phoneUpdate}</p>
    <p style="margin-bottom: 0;">Email ID :- ${data.emailUpdate}</p>
  `;
}