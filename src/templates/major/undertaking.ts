// src/templates/major/undertaking.ts
import { Document, Paragraph, TextRun, AlignmentType } from 'docx';
import { NormalizedData } from '../registry.js';

const FONT = 'Calibri';
const HEADING_SIZE = 14;
const BODY_SIZE = 12;
const LINE_SPACING = 360;

export function generateUndertakingDocx(data: NormalizedData): Document {
  const spouseClause = data.wifeOf ? ` ${data.wifeOf}${data.spouseName1 ? ' ' + data.spouseName1 : ''}` : '';
  const relationBlock = `${data.updateRelation} ${data.fatherSpouseName}${spouseClause}`;

  const clauses = [
    'The information and documents furnished by me in connection with my application for publication in the Gazette of India are genuine, true, complete and correct. I understand that furnishing any false, forged, fabricated, invalid or incorrect document or information may result in withholding or cancellation of the proposed/earlier Gazette publication and may also attract legal action under the applicable rules. I will be solely responsible for the genuineness, validity and correctness of the documents and particulars furnished by me.',
    'If any document or particulars furnished by me to the Department at any stage are found to be false, forged, invalid, incorrect, or otherwise not in order, the processing or publication of my request may be withheld or canceled , and the Department of Publication shall be at liberty to refer the matter for appropriate legal action against me.',
    'I hereby give my consent for the verification of the documents submitted and the particulars furnished by me from the concerned/respective issuing authority or any other competent authority, as may be deemed necessary by the Department of Publication.',
    'I further agree that my case may be withheld until receipt of the verification report from the concerned/respective issuing authority and may be forwarded for publication in the Gazette of India only after receipt of the verification reports from the concerned verifying authorities.'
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
            spacing: { line: LINE_SPACING, after: 240 },
            children: [
              new TextRun({
                text: 'DECLARATION/ UNDERTAKING REGARDING THE GENUINENESS OF DOCUMENTS AND PARTICULARS FURNISHED WITH THE APPLICATION FOR PUBLICATION IN THE GAZETTE OF INDIA',
                font: FONT,
                size: 12,
                bold: true
              })
            ]
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 140 },
            children: [
              new TextRun({
                text: `I, ${data.oldName} ${relationBlock} residing at ${data.updateAddress},`,
                font: FONT,
                size: BODY_SIZE
              })
            ]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 180 },
            children: [
              new TextRun({
                text: 'Marital status Married declare that:-',
                font: FONT,
                size: BODY_SIZE
              })
            ]
          }),
          ...clauses.map((clause, idx) =>
            new Paragraph({
              alignment: AlignmentType.JUSTIFIED,
              spacing: { line: LINE_SPACING, after: 140 },
              children: [
                new TextRun({
                  text: `${idx + 1}.  ${clause}`,
                  font: FONT,
                  size: BODY_SIZE
                })
              ]
            })
          ),
          new Paragraph({
            spacing: { line: LINE_SPACING, before: 200, after: 80 },
            children: [new TextRun({ text: 'Signature: - ______________', font: FONT, size: BODY_SIZE })]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 80 },
            children: [new TextRun({ text: `Name :- ${data.oldName}`, font: FONT, size: BODY_SIZE })]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 80 },
            children: [new TextRun({ text: `Fathers/Spouse Name:- ${data.fatherSpouseName}`, font: FONT, size: BODY_SIZE })]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 80 },
            children: [new TextRun({ text: `Address :- ${data.updateAddress}.`, font: FONT, size: BODY_SIZE })]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 80 },
            children: [new TextRun({ text: `Mobile No. :- ${data.phoneUpdate}`, font: FONT, size: BODY_SIZE })]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 80 },
            children: [new TextRun({ text: `Email ID :- ${data.emailUpdate}`, font: FONT, size: BODY_SIZE })]
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 0 },
            children: [new TextRun({ text: `Date :- ${data.numDate}`, font: FONT, size: BODY_SIZE })]
          })
        ]
      }
    ]
  });
}

export function generateUndertakingHtml(data: NormalizedData): string {
  const spouseClause = data.wifeOf ? ` ${data.wifeOf}${data.spouseName1 ? ' ' + data.spouseName1 : ''}` : '';
  const relationBlock = `${data.updateRelation} ${data.fatherSpouseName}${spouseClause}`;

  return `
    <div class="doc-title" style="text-decoration: none;">
      DECLARATION/ UNDERTAKING REGARDING THE GENUINENESS OF DOCUMENTS AND PARTICULARS FURNISHED WITH THE APPLICATION FOR PUBLICATION IN THE GAZETTE OF INDIA
    </div>
    <p class="text-justify" style="margin-bottom: 6pt;">
      I, ${data.oldName} ${relationBlock} residing at ${data.updateAddress},
    </p>
    <p style="margin-bottom: 12pt;">Marital status Married declare that:-</p>
    
    <p class="text-justify" style="margin-bottom: 8pt;">
      1. The information and documents furnished by me in connection with my application for publication in the Gazette of India are genuine, true, complete and correct. I understand that furnishing any false, forged, fabricated, invalid or incorrect document or information may result in withholding or cancellation of the proposed/earlier Gazette publication and may also attract legal action under the applicable rules. I will be solely responsible for the genuineness, validity and correctness of the documents and particulars furnished by me.
    </p>
    <p class="text-justify" style="margin-bottom: 8pt;">
      2. &nbsp;If any document or particulars furnished by me to the Department at any stage are found to be false, forged, invalid, incorrect, or otherwise not in order, the processing or publication of my request may be withheld or canceled , and the Department of Publication shall be at liberty to refer the matter for appropriate legal action against me.
    </p>
    <p class="text-justify" style="margin-bottom: 8pt;">
      3. &nbsp;I hereby give my consent for the verification of the documents submitted and the particulars furnished by me from the concerned/respective issuing authority or any other competent authority, as may be deemed necessary by the Department of Publication.
    </p>
    <p class="text-justify" style="margin-bottom: 12pt;">
      4. &nbsp;I further agree that my case may be withheld until receipt of the verification report from the concerned/respective issuing authority and may be forwarded for publication in the Gazette of India only after receipt of the verification reports from the concerned verifying authorities.
    </p>
    
    <p style="margin-bottom: 5pt;">Signature: - ______________</p>
    <p style="margin-bottom: 5pt;">Name :- ${data.oldName}</p>
    <p style="margin-bottom: 5pt;">Fathers/Spouse Name:- ${data.fatherSpouseName}</p>
    <p style="margin-bottom: 5pt;">Address :- ${data.updateAddress}.</p>
    <p style="margin-bottom: 5pt;">Mobile No. :- ${data.phoneUpdate}</p>
    <p style="margin-bottom: 5pt;">Email ID :- ${data.emailUpdate}</p>
    <p style="margin-bottom: 0;">Date :- ${data.numDate}</p>
  `;
}