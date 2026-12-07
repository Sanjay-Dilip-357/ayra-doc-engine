// src/templates/major/unmarried/cd.ts
import { Document, Paragraph, TextRun, AlignmentType } from 'docx';
import { NormalizedData } from '../../registry.js';

const FONT = 'Calibri';
const HEADING_SIZE = 14;
const BODY_SIZE = 12;
const LINE_SPACING = 240;

export function generateUnmarriedCdDocx(data: NormalizedData): Document {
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
                text: `I hitherto known as ${data.oldName} ${data.updateRelation} ${data.fatherSpouseName}, R/o ${data.updateAddress}, have changed my name and shall hereafter be known as ${data.newName}.`,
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

export function generateUnmarriedCdHtml(data: NormalizedData): string {
  return `
    <p class="text-justify" style="margin-bottom: 12pt;">
      I hitherto known as ${data.oldName} ${data.updateRelation} ${data.fatherSpouseName}, R/o ${data.updateAddress}, have changed my name and shall hereafter be known as ${data.newName}.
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