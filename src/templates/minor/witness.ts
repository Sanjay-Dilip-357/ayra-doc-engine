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

export function generateMinorWitnessHtml(data: NormalizedData): string {
  const fatherMotherName = escapeHtml(data.fatherMotherName || data['FATHER-MOTHER_NAME'] || '');
  const relation = escapeHtml(data.updateRelation || data.UPDATE_RELATION || 'S/o');
  const fatherSpouseName = escapeHtml(data.fatherSpouseName || data['FATHER-SPOUSE_NAME'] || '');
  const wifeClause = escapeHtml(getWifeClause(data));
  const address = escapeHtml(data.updateAddress || data.UPDATE_ADDRESS || '');
  const sonDaughter = escapeHtml(data.sonDaughter || data['SON-DAUGHTER'] || 'SON');
  const oldName = escapeHtml(data.oldName || data.OLD_NAME || '');
  const newName = escapeHtml(data.newName || data.NEW_NAME || oldName);
  const age = escapeHtml(data.updateAge || data.UPDATE_AGE || '');
  const heShe = escapeHtml(data.heShe || data.HE_SHE || 'HE');

  const witnessName1 = escapeHtml(data.witnessName1 || data.WITNESS_NAME1 || '');
  const witnessAddress1 = escapeHtml(data.witnessAddress1 || data.WITNESS_ADDRESS1 || '');
  const witnessPhone1 = escapeHtml(data.witnessPhone1 || data.WITNESS_PHONE1 || '');

  const witnessName2 = escapeHtml(data.witnessName2 || data.WITNESS_NAME2 || '');
  const witnessAddress2 = escapeHtml(data.witnessAddress2 || data.WITNESS_ADDRESS2 || '');
  const witnessPhone2 = escapeHtml(data.witnessPhone2 || data.WITNESS_PHONE2 || '');

  return `
    <div>
      <div class="doc-title">
        SPECIMEN FORM FOR CHANGE OF NAME OF MINOR
      </div>

      <p style="margin-bottom: 14pt; text-align: justify;">
        I,  ${fatherMotherName} ${relation} ${fatherSpouseName}${wifeClause}, residing at ${address}, have changed the name of my minor ${sonDaughter} ${oldName} aged ${age} years and ${heShe} shall thereafter be known as ${newName}.
      </p>

      <p style="margin-bottom: 18pt; text-align: justify;">
        It is certified that I have complied with other legal requirements in this connection.
      </p>

      <table class="layout-table" style="width: 100%; margin-bottom: 24pt;">
        <tr>
          <td style="width: 50%;"></td>
          <td style="width: 50%; text-align: right;">
            <strong>${fatherMotherName}</strong><br>
            Signature of Guardian
          </td>
        </tr>
      </table>

      <table class="layout-table" style="width: 100%; margin-top: 14pt;">
        <tr>
          <td style="width: 50%; vertical-align: top; padding-right: 12pt;">
            <p style="font-weight: bold; margin-bottom: 6pt;">Witness No.1</p>
            <p style="margin: 0 0 4pt 0;">Signature:-_____________</p>
            <p style="margin: 0 0 4pt 0;">Full Name:- ${witnessName1}</p>
            <p style="margin: 0 0 4pt 0;">Address:- ${witnessAddress1}.</p>
            <p style="margin: 0 0 4pt 0;">Mobile:- ${witnessPhone1}</p>
          </td>
          <td style="width: 50%; vertical-align: top; padding-left: 12pt;">
            <p style="font-weight: bold; margin-bottom: 6pt;">Witness No.2</p>
            <p style="margin: 0 0 4pt 0;">Signature:-_____________</p>
            <p style="margin: 0 0 4pt 0;">Full Name: - ${witnessName2}</p>
            <p style="margin: 0 0 4pt 0;">Address:- ${witnessAddress2}.</p>
            <p style="margin: 0 0 4pt 0;">Mobile:- ${witnessPhone2}</p>
          </td>
        </tr>
      </table>
    </div>
  `;
}

export function generateMinorWitnessDocx(data: NormalizedData): Document {
  const fatherMotherName = data.fatherMotherName || data['FATHER-MOTHER_NAME'] || '';
  const relation = data.updateRelation || data.UPDATE_RELATION || 'S/o';
  const fatherSpouseName = data.fatherSpouseName || data['FATHER-SPOUSE_NAME'] || '';
  const wifeClause = getWifeClause(data);
  const address = data.updateAddress || data.UPDATE_ADDRESS || '';
  const sonDaughter = data.sonDaughter || data['SON-DAUGHTER'] || 'SON';
  const oldName = data.oldName || data.OLD_NAME || '';
  const newName = data.newName || data.NEW_NAME || oldName;
  const age = data.updateAge || data.UPDATE_AGE || '';
  const heShe = data.heShe || data.HE_SHE || 'HE';

  const witnessName1 = data.witnessName1 || data.WITNESS_NAME1 || '';
  const witnessAddress1 = data.witnessAddress1 || data.WITNESS_ADDRESS1 || '';
  const witnessPhone1 = data.witnessPhone1 || data.WITNESS_PHONE1 || '';

  const witnessName2 = data.witnessName2 || data.WITNESS_NAME2 || '';
  const witnessAddress2 = data.witnessAddress2 || data.WITNESS_ADDRESS2 || '';
  const witnessPhone2 = data.witnessPhone2 || data.WITNESS_PHONE2 || '';

  return new Document({
    sections: [
      {
        properties: { page: { margin: PAGE_MARGINS } },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { line: LINE_SPACING, after: 280 },
            children: [
              new TextRun({ text: 'SPECIMEN FORM FOR CHANGE OF NAME OF MINOR', bold: true, size: HEADING_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { line: LINE_SPACING, after: 180 },
            children: [
              new TextRun({
                text: `I,  ${fatherMotherName} ${relation} ${fatherSpouseName}${wifeClause}, residing at ${address}, have changed the name of my minor ${sonDaughter} ${oldName} aged ${age} years and ${heShe} shall thereafter be known as ${newName}.`,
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
                text: 'It is certified that I have complied with other legal requirements in this connection.',
                size: BODY_SIZE,
                font: FONT_FAMILY,
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.RIGHT,
            spacing: { line: LINE_SPACING, after: 240 },
            children: [
              new TextRun({ text: `${fatherMotherName}\n`, bold: true, size: BODY_SIZE, font: FONT_FAMILY }),
              new TextRun({ text: 'Signature of Guardian', size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 60 },
            children: [
              new TextRun({ text: 'Witness No.1', bold: true, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 60 },
            children: [
              new TextRun({ text: `Signature:-_____________\tFull Name:- ${witnessName1}`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 60 },
            children: [
              new TextRun({ text: `Address:- ${witnessAddress1}.`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 180 },
            children: [
              new TextRun({ text: `Mobile:- ${witnessPhone1}`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 60 },
            children: [
              new TextRun({ text: 'Witness No.2', bold: true, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 60 },
            children: [
              new TextRun({ text: `Signature:-_____________\tFull Name: - ${witnessName2}`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 60 },
            children: [
              new TextRun({ text: `Address:- ${witnessAddress2}.`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
          new Paragraph({
            spacing: { line: LINE_SPACING, after: 60 },
            children: [
              new TextRun({ text: `Mobile:- ${witnessPhone2}`, size: BODY_SIZE, font: FONT_FAMILY }),
            ],
          }),
        ],
      },
    ],
  });
}