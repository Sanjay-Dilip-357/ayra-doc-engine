// src/templates/major/affidavit.ts
import { Document, Paragraph, TextRun, AlignmentType } from 'docx';
import { NormalizedData } from '../registry.js';

const FONT = 'Calibri';
const HEADING_SIZE = 20;
const BODY_SIZE = 14;
const LINE_SPACING = 360;

export function generateAffidavitDocx(data: NormalizedData): Document {
  const spouseClause = data.wifeOf ? ` ${data.wifeOf}${data.spouseName1 ? ' ' + data.spouseName1 : ''}` : '';
  const relationBlock = `${data.updateRelation} ${data.fatherSpouseName}${spouseClause}`;

  const clauses = [
    'That I am citizen of India.',
    'l am residing at above said premises.',
    `Gender is ${data.genderUpdate}`,
    `I am ${data.castUpdate} by birth`,
    `That now i have changed the name from ${data.oldName} to ${data.newName}.`,
    `That in future, I should be known as ${data.newName}.`,
    'The title, surname, etc. in my new name belongs to the same category i.e I am not changing my category.',
    'It is my true and correct statement.',
    'The contents of the undertaking are correct to best of knowledge and belief and nothing is concealed. I shall be fully responsible for any misrepresentation and consequences if arise in future.'
  ];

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
                text: 'AFFIDAVIT/UNDERTAKING',
                font: FONT,
                size: HEADING_SIZE,
                bold: true,
                underline: {}
              })
            ]
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 200 },
            children: [
              new TextRun({
                text: `I, ${data.oldName} ${relationBlock} residing at ${data.updateAddress}, do solemnly hereby declare and affirm as under:-`,
                font: FONT,
                size: BODY_SIZE
              })
            ]
          }),
          ...clauses.map((clause, idx) =>
            new Paragraph({
              alignment: AlignmentType.JUSTIFIED,
              spacing: { line: LINE_SPACING, after: 120 },
              children: [
                new TextRun({
                  text: `${idx + 1}.\t${clause}`,
                  font: FONT,
                  size: BODY_SIZE
                })
              ]
            })
          ),
          new Paragraph({
            alignment: AlignmentType.RIGHT,
            spacing: { line: LINE_SPACING, before: 240, after: 240 },
            children: [
              new TextRun({
                text: 'DEPONENT',
                font: FONT,
                size: BODY_SIZE,
                bold: true
              })
            ]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 120 },
            children: [
              new TextRun({
                text: 'VERIFICATION:',
                font: FONT,
                size: BODY_SIZE,
                bold: true,
                underline: {}
              })
            ]
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 240 },
            children: [
              new TextRun({
                text: `Verified at Bangalore on this ${data.alphaDate} that the contents of above affidavit are true to my knowledge and nothing have been concealed thereof.`,
                font: FONT,
                size: BODY_SIZE
              })
            ]
          }),
          new Paragraph({
            alignment: AlignmentType.RIGHT,
            spacing: { line: LINE_SPACING, after: 0 },
            children: [
              new TextRun({
                text: 'DEPONENT',
                font: FONT,
                size: BODY_SIZE,
                bold: true
              })
            ]
          })
        ]
      }
    ]
  });
}

export function generateAffidavitHtml(data: NormalizedData): string {
  const spouseClause = data.wifeOf ? ` ${data.wifeOf}${data.spouseName1 ? ' ' + data.spouseName1 : ''}` : '';
  const relationBlock = `${data.updateRelation} ${data.fatherSpouseName}${spouseClause}`;

  return `
    <div class="doc-title">AFFIDAVIT/UNDERTAKING</div>
    <p class="text-justify" style="margin-bottom: 12pt;">
      I, ${data.oldName} ${relationBlock} residing at ${data.updateAddress}, do solemnly hereby declare and affirm as under:-
    </p>
    <p style="margin-bottom: 6pt;">1.&nbsp;&nbsp;&nbsp;&nbsp;That I am citizen of India.</p>
    <p style="margin-bottom: 6pt;">2.&nbsp;&nbsp;&nbsp;&nbsp;l am residing at above said premises.</p>
    <p style="margin-bottom: 6pt;">3.&nbsp;&nbsp;&nbsp;&nbsp;Gender is ${data.genderUpdate}</p>
    <p style="margin-bottom: 6pt;">4.&nbsp;&nbsp;&nbsp;&nbsp;I am ${data.castUpdate} by birth</p>
    <p style="margin-bottom: 6pt;">5.&nbsp;&nbsp;&nbsp;&nbsp;That now i have changed the name from ${data.oldName} to ${data.newName}.</p>
    <p style="margin-bottom: 6pt;">6.&nbsp;&nbsp;&nbsp;&nbsp;That in future, I should be known as ${data.newName}.</p>
    <p style="margin-bottom: 6pt;">7.&nbsp;&nbsp;&nbsp;&nbsp;The title, surname, etc. in my new name belongs to the same category i.e I am not changing my category.</p>
    <p style="margin-bottom: 6pt;">8.&nbsp;&nbsp;&nbsp;&nbsp;It is my true and correct statement.</p>
    <p style="margin-bottom: 12pt;">9.&nbsp;&nbsp;&nbsp;&nbsp;The contents of the undertaking are correct to best of knowledge and belief and nothing is concealed. I shall be fully responsible for any misrepresentation and consequences if arise in future.</p>
    
    <table class="layout-table" style="margin-top: 10pt; margin-bottom: 10pt;">
      <tr>
        <td style="text-align: right;" class="bold">DEPONENT</td>
      </tr>
    </table>

    <p class="bold underline" style="margin-bottom: 6pt;">VERIFICATION:</p>
    <p class="text-justify" style="margin-bottom: 12pt;">
      Verified at Bangalore on this ${data.alphaDate} that the contents of above affidavit are true to my knowledge and nothing have been concealed thereof.
    </p>

    <table class="layout-table" style="margin-top: 10pt; margin-bottom: 0;">
      <tr>
        <td style="text-align: right;" class="bold">DEPONENT</td>
      </tr>
    </table>
  `;
}