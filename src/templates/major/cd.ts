// src/templates/major/cd.ts
import { Document, Paragraph, TextRun, AlignmentType } from 'docx';
import { NormalizedData } from '../registry.js';

const FONT = 'Calibri';
const HEADING_SIZE = 14;
const BODY_SIZE = 12;
const LINE_SPACING = 240;

export function generateCdDocx(data: NormalizedData): Document {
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
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 180 },
            children: [
              new TextRun({
                text: `I hitherto known as ${data.oldName} ${relationBlock}, residing at ${data.updateAddress}, have changed my name and shall hereafter be known as ${data.newName}.`,
                font: FONT,
                size: BODY_SIZE
              })
            ]
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 360 },
            children: [
              new TextRun({
                text: 'It is certified that I have complied with other legal requirements in this connection.',
                font: FONT,
                size: BODY_SIZE
              })
            ]
          }),
          new Paragraph({
            alignment: AlignmentType.RIGHT,
            spacing: { line: LINE_SPACING, after: 80 },
            children: [
              new TextRun({
                text: data.oldName,
                font: FONT,
                size: BODY_SIZE,
                bold: true
              })
            ]
          }),
          new Paragraph({
            alignment: AlignmentType.RIGHT,
            spacing: { line: LINE_SPACING, after: 0 },
            children: [
              new TextRun({
                text: '[Signature (in existing old name)]',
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

export function generateCdHtml(data: NormalizedData): string {
  const spouseClause = data.wifeOf ? ` ${data.wifeOf}${data.spouseName1 ? ' ' + data.spouseName1 : ''}` : '';
  const relationBlock = `${data.updateRelation} ${data.fatherSpouseName}${spouseClause}`;

  return `
    <p class="text-justify" style="margin-bottom: 12pt;">
      I hitherto known as ${data.oldName} ${relationBlock}, residing at ${data.updateAddress}, have changed my name and shall hereafter be known as ${data.newName}.
    </p>
    <p class="text-justify" style="margin-bottom: 24pt;">
      It is certified that I have complied with other legal requirements in this connection.
    </p>
    
    <table class="layout-table" style="margin-top: 24pt; margin-bottom: 0;">
      <tr>
        <td style="text-align: right;">
          <div class="bold" style="margin-bottom: 4pt;">${data.oldName}</div>
          <div>[Signature (in existing old name)]</div>
        </td>
      </tr>
    </table>
  `;
}