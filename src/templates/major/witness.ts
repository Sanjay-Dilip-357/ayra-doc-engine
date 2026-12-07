// src/templates/major/witness.ts
import { Document, Paragraph, TextRun, AlignmentType } from 'docx';
import { NormalizedData } from '../registry.js';

const FONT = 'Calibri';
const HEADING_SIZE = 28;
const BODY_SIZE = 24;
const LINE_SPACING = 360;

export function generateWitnessDocx(data: NormalizedData): Document {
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
                text: 'SPECIMEN FOR CHANGE OF NAME FOR MAJOR',
                font: FONT,
                size: HEADING_SIZE,
                bold: true,
                underline: {}
              })
            ]
          }),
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
            spacing: { line: LINE_SPACING, after: 280 },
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
            spacing: { line: LINE_SPACING, after: 60 },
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
            spacing: { line: LINE_SPACING, after: 320 },
            children: [
              new TextRun({
                text: 'Signature(in existing Old Name)',
                font: FONT,
                size: BODY_SIZE
              })
            ]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 100 },
            children: [new TextRun({ text: 'Witness No:- 1', font: FONT, size: BODY_SIZE, bold: true })]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 80 },
            children: [
              new TextRun({ text: `Full Name:-  ${data.witnessName1} `, font: FONT, size: BODY_SIZE }),
              new TextRun({ text: 'Signature :- ______________________', font: FONT, size: BODY_SIZE })
            ]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 80 },
            children: [new TextRun({ text: `Address :-  ${data.witnessAddress1}.`, font: FONT, size: BODY_SIZE })]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 240 },
            children: [new TextRun({ text: `Mobile :- ${data.witnessPhone1}`, font: FONT, size: BODY_SIZE })]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 100 },
            children: [new TextRun({ text: 'Witness No:- 2', font: FONT, size: BODY_SIZE, bold: true })]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 80 },
            children: [
              new TextRun({ text: `Full Name:- ${data.witnessName2} `, font: FONT, size: BODY_SIZE }),
              new TextRun({ text: 'Signature :- ___________________', font: FONT, size: BODY_SIZE })
            ]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 80 },
            children: [new TextRun({ text: `Address :-  ${data.witnessAddress2}.`, font: FONT, size: BODY_SIZE })]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 0 },
            children: [new TextRun({ text: `Mobile :- ${data.witnessPhone2}`, font: FONT, size: BODY_SIZE })]
          })
        ]
      }
    ]
  });
}

export function generateWitnessHtml(data: NormalizedData): string {
  const spouseClause = data.wifeOf ? ` ${data.wifeOf}${data.spouseName1 ? ' ' + data.spouseName1 : ''}` : '';
  const relationBlock = `${data.updateRelation} ${data.fatherSpouseName}${spouseClause}`;

  return `
    <div class="doc-title">SPECIMEN FOR CHANGE OF NAME FOR MAJOR</div>
    <p class="text-justify" style="margin-bottom: 12pt;">
      I hitherto known as ${data.oldName} ${relationBlock}, residing at ${data.updateAddress}, have changed my name and shall hereafter be known as ${data.newName}.
    </p>
    <p class="text-justify" style="margin-bottom: 18pt;">
      It is certified that I have complied with other legal requirements in this connection.
    </p>
    
    <table class="layout-table" style="margin-bottom: 24pt;">
      <tr>
        <td style="text-align: right;">
          <div class="bold">${data.oldName}</div>
          <div>Signature(in existing Old Name)</div>
        </td>
      </tr>
    </table>

    <p class="bold" style="margin-bottom: 6pt;">Witness No:- 1</p>
    <table class="layout-table" style="margin-top: 0; margin-bottom: 4pt;">
      <tr>
        <td style="width: 50%;">Full Name:- &nbsp;${data.witnessName1}</td>
        <td style="width: 50%; text-align: right;">Signature :- ______________________</td>
      </tr>
    </table>
    <p style="margin-bottom: 4pt;">Address :- &nbsp;${data.witnessAddress1}.</p>
    <p style="margin-bottom: 18pt;">Mobile :- ${data.witnessPhone1}</p>

    <p class="bold" style="margin-bottom: 6pt;">Witness No:- 2</p>
    <table class="layout-table" style="margin-top: 0; margin-bottom: 4pt;">
      <tr>
        <td style="width: 50%;">Full Name:- ${data.witnessName2}</td>
        <td style="width: 50%; text-align: right;">Signature :- ___________________</td>
      </tr>
    </table>
    <p style="margin-bottom: 4pt;">Address :- &nbsp;${data.witnessAddress2}.</p>
    <p style="margin-bottom: 0;">Mobile :- ${data.witnessPhone2}</p>
  `;
}