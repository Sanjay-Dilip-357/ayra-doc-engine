// src/templates/major/cdCertificate.ts
import { Document, Paragraph, TextRun, AlignmentType } from 'docx';
import { NormalizedData } from '../registry.js';

const FONT = 'Calibri';
const HEADING_SIZE = 14;
const BODY_SIZE = 12;
const LINE_SPACING = 240;

export function generateCdCertificateDocx(data: NormalizedData): Document {
  const spouseClause = data.wifeOf ? ` ${data.wifeOf}${data.spouseName1 ? ' ' + data.spouseName1 : ''}` : '';
  const relationBlock = `${data.updateRelation} ${data.fatherSpouseName}${spouseClause}`;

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
            spacing: { line: LINE_SPACING, after: 280 },
            children: [
              new TextRun({
                text: 'CD CERTIFICATE',
                font: FONT,
                size: HEADING_SIZE,
                bold: true,
                underline: {}
              })
            ]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 140 },
            children: [new TextRun({ text: 'This is to certified that: -', font: FONT, size: BODY_SIZE })]
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 180 },
            children: [
              new TextRun({
                text: `I, ${data.oldName} ${relationBlock}, residing at ${data.updateAddress}, do solemnly hereby declare and affirm as under:-`,
                font: FONT,
                size: BODY_SIZE
              })
            ]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 120 },
            children: [new TextRun({ text: '1.\tThat the matter in the CD and the hard copy is same and I am responsible for any mismatch.', font: FONT, size: BODY_SIZE })]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 120 },
            children: [new TextRun({ text: '2.\tThat I am responsible for quality of CD.', font: FONT, size: BODY_SIZE })]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 120 },
            children: [new TextRun({ text: '3.\tThat the CD in MS Word format.', font: FONT, size: BODY_SIZE })]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 360 },
            children: [new TextRun({ text: '4.\tThat the above statement is true and correct.', font: FONT, size: BODY_SIZE })]
          }),
          new Paragraph({
            alignment: AlignmentType.RIGHT,
            spacing: { line: LINE_SPACING, after: 0 },
            children: [
              new TextRun({
                text: 'Signature Of Applicant',
                font: FONT,
                size: BODY_SIZE
              })
            ]
          })
        ]
      }
    ]
  });
}

export function generateCdCertificateHtml(data: NormalizedData): string {
  const spouseClause = data.wifeOf ? ` ${data.wifeOf}${data.spouseName1 ? ' ' + data.spouseName1 : ''}` : '';
  const relationBlock = `${data.updateRelation} ${data.fatherSpouseName}${spouseClause}`;

  return `
    <div class="doc-title">CD CERTIFICATE</div>
    <p style="margin-bottom: 8pt;">This is to certified that: -</p>
    <p class="text-justify" style="margin-bottom: 14pt;">
      I, ${data.oldName} ${relationBlock}, residing at ${data.updateAddress}, do solemnly hereby declare and affirm as under:-
    </p>
    <p style="margin-bottom: 8pt;">1.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;That the matter in the CD and the hard copy is same and I am responsible for any mismatch.</p>
    <p style="margin-bottom: 8pt;">2.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;That I am responsible for quality of CD.</p>
    <p style="margin-bottom: 8pt;">3.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;That the CD in MS Word format.</p>
    <p style="margin-bottom: 24pt;">4.&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;That the above statement is true and correct.</p>

    <table class="layout-table" style="margin-top: 40pt; margin-bottom: 0;">
      <tr>
        <td style="text-align: right;">Signature Of Applicant</td>
      </tr>
    </table>
  `;
}