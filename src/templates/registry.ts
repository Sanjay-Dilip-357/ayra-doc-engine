// ayra-doc-engine/src/templates/registry.ts
import { Document, Packer } from 'docx';
import JSZip from 'jszip';

// Major (Married / General)
import { generateAffidavitDocx, generateAffidavitHtml } from './major/affidavit.js';
import { generateUndertakingDocx, generateUndertakingHtml } from './major/undertaking.js';
import { generateWitnessDocx, generateWitnessHtml } from './major/witness.js';
import { generateCdDocx, generateCdHtml } from './major/cd.js';
import { generateCdCertificateDocx, generateCdCertificateHtml } from './major/cdCertificate.js';
import { generateRequestLetterDocx, generateRequestLetterHtml } from './major/requestLetter.js';

// Major (Unmarried Female)
import { generateUnmarriedAffidavitDocx, generateUnmarriedAffidavitHtml } from './major/unmarried/affidavit.js';
import { generateUnmarriedUndertakingDocx, generateUnmarriedUndertakingHtml } from './major/unmarried/undertaking.js';
import { generateUnmarriedWitnessDocx, generateUnmarriedWitnessHtml } from './major/unmarried/witness.js';
import { generateUnmarriedCdDocx, generateUnmarriedCdHtml } from './major/unmarried/cd.js';
import { generateUnmarriedCdCertificateDocx, generateUnmarriedCdCertificateHtml } from './major/unmarried/cdCertificate.js';
import { generateUnmarriedRequestLetterDocx, generateUnmarriedRequestLetterHtml } from './major/unmarried/requestLetter.js';

// Minor (Child / 7 Documents)
import { generateMinorAffidavitDocx, generateMinorAffidavitHtml } from './minor/affidavit.js';
import { generateMinorUndertakingDocx, generateMinorUndertakingHtml } from './minor/undertaking.js';
import { generateMinorWitnessDocx, generateMinorWitnessHtml } from './minor/witness.js';
import { generateMinorCdDocx, generateMinorCdHtml } from './minor/cd.js';
import { generateMinorCdCertificateDocx, generateMinorCdCertificateHtml } from './minor/cdCertificate.js';
import { generateMinorRequestLetterDocx, generateMinorRequestLetterHtml } from './minor/requestLetter.js';
import { generateMinorSelfAttestationDocx, generateMinorSelfAttestationHtml } from './minor/selfAttestation.js';

// Religion (Married / General)
import { generateReligionAffidavitDocx, generateReligionAffidavitHtml } from './religion/affidavit.js';
import { generateReligionUndertakingDocx, generateReligionUndertakingHtml } from './religion/undertaking.js';
import { generateReligionWitnessDocx, generateReligionWitnessHtml } from './religion/witness.js';
import { generateReligionCdDocx, generateReligionCdHtml } from './religion/cd.js';
import { generateReligionCdCertificateDocx, generateReligionCdCertificateHtml } from './religion/cdCertificate.js';
import { generateReligionRequestLetterDocx, generateReligionRequestLetterHtml } from './religion/requestLetter.js';

// Religion (Unmarried Female)
import { generateReligionUnmarriedAffidavitDocx, generateReligionUnmarriedAffidavitHtml } from './religion/unmarried/affidavit.js';
import { generateReligionUnmarriedUndertakingDocx, generateReligionUnmarriedUndertakingHtml } from './religion/unmarried/undertaking.js';
import { generateReligionUnmarriedWitnessDocx, generateReligionUnmarriedWitnessHtml } from './religion/unmarried/witness.js';
import { generateReligionUnmarriedCdDocx, generateReligionUnmarriedCdHtml } from './religion/unmarried/cd.js';
import { generateReligionUnmarriedCdCertificateDocx, generateReligionUnmarriedCdCertificateHtml } from './religion/unmarried/cdCertificate.js';
import { generateReligionUnmarriedRequestLetterDocx, generateReligionUnmarriedRequestLetterHtml } from './religion/unmarried/requestLetter.js';

export interface NormalizedData {
  oldName: string;
  newName: string;
  fatherSpouseName: string;
  updateRelation: string;
  wifeOf: string;
  spouseName1: string;
  updateAddress: string;
  genderUpdate: string;
  castUpdate: string;
  phoneUpdate: string;
  emailUpdate: string;
  numDate: string;
  alphaDate: string;
  witnessName1: string;
  witnessAddress1: string;
  witnessPhone1: string;
  witnessName2: string;
  witnessAddress2: string;
  witnessPhone2: string;
  // Minor specific fields
  fatherMotherName: string;
  sonDaughter: string;
  childDob: string;
  birthPlace: string;
  updateAge: string;
  heShe: string;
  // Metadata / flags
  template_type?: string;
  template_folder?: string;
  folder_type?: string;
  category?: string;
  is_unmarried?: boolean;
  is_minor?: boolean;
  is_religion?: boolean;
  marital_status?: string;
  [key: string]: any;
}

export interface TemplateSuite {
  generateDocxBundle: (data: NormalizedData) => { name: string; doc: Document }[];
  generateCdDocx: (data: NormalizedData) => Document;
  generateCdHtml: (data: NormalizedData) => string;
  generatePrintPagesHtml: (data: NormalizedData) => string[];
}

/**
 * Normalizes incoming PHP payload into standard camelCase & uppercase keys
 */
export function normalizeData(raw: any): NormalizedData {
  const d = raw || {};
  const oldName = d.OLD_NAME || d.old_name || '';
  const newName = d.NEW_NAME || d.new_name || oldName;
  const fatherSpouseName = d['FATHER-SPOUSE_NAME'] || d.FATHER_SPOUSE_NAME || d.fatherspouse_name || d.father_name || '';
  const updateRelation = d.UPDATE_RELATION || d.update_relation || 'S/o';
  const wifeOf = d.WIFE_OF || d.wife_of || '';
  const spouseName1 = d.SPOUSE_NAME1 || d.spouse_name1 || '';
  // The pincode (documents created with one) prints right after the address: "BANGALORE - 560001".
  // Older documents have no PINCODE and print exactly as before.
  const baseAddress = String(d.UPDATE_ADDRESS || d.update_address || '').trim();
  const pincode = String(d.PINCODE || d.pincode || '').trim();
  const updateAddress = pincode && !baseAddress.includes(pincode)
    ? [baseAddress.replace(/[\s,.\-]+$/, ''), pincode].filter(Boolean).join(' - ')
    : baseAddress;
  const genderUpdate = d.GENDER_UPDATE || d.gender_update || d.gender || '';
  const castUpdate = d.CAST_UPDATE || d.cast_update || '';
  const phoneUpdate = d.PHONE_UPDATE || d.phone_update || '';
  const emailUpdate = d.EMAIL_UPDATE || d.email_update || '';
  const numDate = d.NUM_DATE || d.num_date || '';
  const alphaDate = d.ALPHA_DATE || d.alpha_date || '';
  const witnessName1 = d.WITNESS_NAME1 || d.witness_name1 || '';
  const witnessAddress1 = d.WITNESS_ADDRESS1 || d.witness_address1 || '';
  const witnessPhone1 = d.WITNESS_PHONE1 || d.witness_phone1 || '';
  const witnessName2 = d.WITNESS_NAME2 || d.witness_name2 || '';
  const witnessAddress2 = d.WITNESS_ADDRESS2 || d.witness_address2 || '';
  const witnessPhone2 = d.WITNESS_PHONE2 || d.witness_phone2 || '';

  const fatherMotherName = d['FATHER-MOTHER_NAME'] || d.FATHER_MOTHER_NAME || d.fathermother_name || '';
  const sonDaughter = d['SON-DAUGHTER'] || d.SON_DAUGHTER || d.son_daughter || 'son';
  const childDob = d.CHILD_DOB || d.child_dob || '';
  const birthPlace = d.BIRTH_PLACE || d.birth_place || '';
  const updateAge = d.UPDATE_AGE || d.update_age || '';
  const heShe = d.HE_SHE || d.he_she || (sonDaughter.toLowerCase().includes('daughter') || genderUpdate.toLowerCase() === 'female' ? 'she' : 'he');

  return {
    ...d,
    oldName,
    newName,
    fatherSpouseName,
    updateRelation,
    wifeOf,
    spouseName1,
    updateAddress,
    genderUpdate,
    castUpdate,
    phoneUpdate,
    emailUpdate,
    numDate,
    alphaDate,
    witnessName1,
    witnessAddress1,
    witnessPhone1,
    witnessName2,
    witnessAddress2,
    witnessPhone2,
    fatherMotherName,
    sonDaughter,
    childDob,
    birthPlace,
    updateAge,
    heShe,
  };
}

// ============================================================================
// 1. MAJOR (MARRIED / GENERAL) SUITE
// ============================================================================
const majorMarriedSuite: TemplateSuite = {
  generateDocxBundle: (data: NormalizedData) => [
    { name: '1_Affidavit.docx', doc: generateAffidavitDocx(data) },
    { name: '2_Undertaking.docx', doc: generateUndertakingDocx(data) },
    { name: '3_Witness.docx', doc: generateWitnessDocx(data) },
    { name: '4_CD.docx', doc: generateCdDocx(data) },
    { name: '5_CD_Certificate.docx', doc: generateCdCertificateDocx(data) },
    { name: '6_Request_Letter.docx', doc: generateRequestLetterDocx(data) },
  ],
  generateCdDocx: (data: NormalizedData) => generateCdDocx(data),
  generateCdHtml: (data: NormalizedData) => generateCdHtml(data),
  generatePrintPagesHtml: (data: NormalizedData) => [
    generateAffidavitHtml(data),
    generateUndertakingHtml(data),
    generateWitnessHtml(data),
    generateCdHtml(data),
    generateCdCertificateHtml(data),
    generateRequestLetterHtml(data),
  ],
};

// ============================================================================
// 2. MAJOR (UNMARRIED FEMALE) SUITE
// ============================================================================
const majorUnmarriedSuite: TemplateSuite = {
  generateDocxBundle: (data: NormalizedData) => [
    { name: '1_Affidavit.docx', doc: generateUnmarriedAffidavitDocx(data) },
    { name: '2_Undertaking.docx', doc: generateUnmarriedUndertakingDocx(data) },
    { name: '3_Witness.docx', doc: generateUnmarriedWitnessDocx(data) },
    { name: '4_CD.docx', doc: generateUnmarriedCdDocx(data) },
    { name: '5_CD_Certificate.docx', doc: generateUnmarriedCdCertificateDocx(data) },
    { name: '6_Request_Letter.docx', doc: generateUnmarriedRequestLetterDocx(data) },
  ],
  generateCdDocx: (data: NormalizedData) => generateUnmarriedCdDocx(data),
  generateCdHtml: (data: NormalizedData) => generateUnmarriedCdHtml(data),
  generatePrintPagesHtml: (data: NormalizedData) => [
    generateUnmarriedAffidavitHtml(data),
    generateUnmarriedUndertakingHtml(data),
    generateUnmarriedWitnessHtml(data),
    generateUnmarriedCdHtml(data),
    generateUnmarriedCdCertificateHtml(data),
    generateUnmarriedRequestLetterHtml(data),
  ],
};

// ============================================================================
// 3. MINOR (CHILD - 7 DOCUMENTS) SUITE
// ============================================================================
const minorSuite: TemplateSuite = {
  generateDocxBundle: (data: NormalizedData) => [
    { name: '1_Affidavit.docx', doc: generateMinorAffidavitDocx(data) },
    { name: '2_Undertaking.docx', doc: generateMinorUndertakingDocx(data) },
    { name: '3_Witness.docx', doc: generateMinorWitnessDocx(data) },
    { name: '4_CD.docx', doc: generateMinorCdDocx(data) },
    { name: '5_CD_Certificate.docx', doc: generateMinorCdCertificateDocx(data) },
    { name: '6_Request_Letter.docx', doc: generateMinorRequestLetterDocx(data) },
    { name: '7_Self_Attestation.docx', doc: generateMinorSelfAttestationDocx(data) },
  ],
  generateCdDocx: (data: NormalizedData) => generateMinorCdDocx(data),
  generateCdHtml: (data: NormalizedData) => generateMinorCdHtml(data),
  generatePrintPagesHtml: (data: NormalizedData) => [
    generateMinorAffidavitHtml(data),
    generateMinorUndertakingHtml(data),
    generateMinorWitnessHtml(data),
    generateMinorCdHtml(data),
    generateMinorCdCertificateHtml(data),
    generateMinorRequestLetterHtml(data),
    generateMinorSelfAttestationHtml(data),
  ],
};

// ============================================================================
// 4. RELIGION (MARRIED / GENERAL) SUITE
// ============================================================================
const religionMarriedSuite: TemplateSuite = {
  generateDocxBundle: (data: NormalizedData) => [
    { name: '1_Affidavit.docx', doc: generateReligionAffidavitDocx(data) },
    { name: '2_Undertaking.docx', doc: generateReligionUndertakingDocx(data) },
    { name: '3_Witness.docx', doc: generateReligionWitnessDocx(data) },
    { name: '4_CD.docx', doc: generateReligionCdDocx(data) },
    { name: '5_CD_Certificate.docx', doc: generateReligionCdCertificateDocx(data) },
    { name: '6_Request_Letter.docx', doc: generateReligionRequestLetterDocx(data) },
  ],
  generateCdDocx: (data: NormalizedData) => generateReligionCdDocx(data),
  generateCdHtml: (data: NormalizedData) => generateReligionCdHtml(data),
  generatePrintPagesHtml: (data: NormalizedData) => [
    generateReligionAffidavitHtml(data),
    generateReligionUndertakingHtml(data),
    generateReligionWitnessHtml(data),
    generateReligionCdHtml(data),
    generateReligionCdCertificateHtml(data),
    generateReligionRequestLetterHtml(data),
  ],
};

// ============================================================================
// 5. RELIGION (UNMARRIED FEMALE) SUITE
// ============================================================================
const religionUnmarriedSuite: TemplateSuite = {
  generateDocxBundle: (data: NormalizedData) => [
    { name: '1_Affidavit.docx', doc: generateReligionUnmarriedAffidavitDocx(data) },
    { name: '2_Undertaking.docx', doc: generateReligionUnmarriedUndertakingDocx(data) },
    { name: '3_Witness.docx', doc: generateReligionUnmarriedWitnessDocx(data) },
    { name: '4_CD.docx', doc: generateReligionUnmarriedCdDocx(data) },
    { name: '5_CD_Certificate.docx', doc: generateReligionUnmarriedCdCertificateDocx(data) },
    { name: '6_Request_Letter.docx', doc: generateReligionUnmarriedRequestLetterDocx(data) },
  ],
  generateCdDocx: (data: NormalizedData) => generateReligionUnmarriedCdDocx(data),
  generateCdHtml: (data: NormalizedData) => generateReligionUnmarriedCdHtml(data),
  generatePrintPagesHtml: (data: NormalizedData) => [
    generateReligionUnmarriedAffidavitHtml(data),
    generateReligionUnmarriedUndertakingHtml(data),
    generateReligionUnmarriedWitnessHtml(data),
    generateReligionUnmarriedCdHtml(data),
    generateReligionUnmarriedCdCertificateHtml(data),
    generateReligionUnmarriedRequestLetterHtml(data),
  ],
};

/**
 * Resolves the appropriate TemplateSuite based on document metadata & flags
 */
export function resolveTemplateSuite(raw: any): TemplateSuite {
  const data = normalizeData(raw);

  const folder = (data.template_folder || data.folder || '').toLowerCase();
  const type = (data.template_type || data.category || '').toLowerCase();
  const subfolder = (data.folder_type || data.subfolder || '').toLowerCase();

  const isMinor = Boolean(
    data.is_minor ||
    type === 'minor_template' ||
    type === 'minor' ||
    folder.includes('minor')
  );

  const isReligion = Boolean(
    data.is_religion ||
    type === 'religion_template' ||
    type === 'religion' ||
    folder.includes('religion')
  );

  // The relation decides married vs unmarried: only "D/o" without a husband uses the unmarried
  // templates. S/o, W/o and "D/o & W/o" (D/o + W/o husband) use the main templates, which have the
  // W/o husband field. The folder flags are only a fallback for payloads without a relation.
  const relation = String(raw?.UPDATE_RELATION ?? raw?.update_relation ?? '').trim().toUpperCase();
  const hasHusband = String(data.spouseName1 || '').trim() !== '';
  const isUnmarried = relation
    ? relation === 'D/O' && !hasHusband
    : Boolean(
        data.is_unmarried ||
        subfolder === 'unmarried' ||
        folder.includes('unmarried') ||
        data.marital_status === 'unmarried'
      );

  if (isMinor) {
    return minorSuite;
  }
  if (isReligion && isUnmarried) {
    return religionUnmarriedSuite;
  }
  if (isReligion) {
    return religionMarriedSuite;
  }
  if (isUnmarried) {
    return majorUnmarriedSuite;
  }
  return majorMarriedSuite;
}

/**
 * Generates continuous A4 HTML preview formatted strictly for Dompdf binary PDF compilation
 */
export function buildPrintPreviewHtml(raw: any): string {
  const data = normalizeData(raw);
  const suite = resolveTemplateSuite(data);
  const pages = suite.generatePrintPagesHtml(data);

  const pagesHtml = pages.map((pageHtml, index) => {
    const isLast = index === pages.length - 1;
    const breakClass = isLast ? 'last-section' : 'section-break';
    return `<div class="legal-page ${breakClass}">${pageHtml}</div>`;
  }).join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Print Preview</title>
<style>
  @page {
    size: A4 portrait;
    margin: 0; /* each document applies its own original page margins (docspec renderer) */
  }
  *, *:before, *:after {
    box-sizing: border-box;
    -webkit-print-color-adjust: exact;
  }
  body {
    font-family: 'Calibri', 'Arial', sans-serif;
    font-size: 12pt;
    line-height: 1.5;
    color: #000;
    margin: 0;
    padding: 0;
    background: #fff;
  }
  .legal-page {
    width: 100%;
    margin: 0;
    padding: 0;
  }
  .section-break {
    page-break-after: always;
    break-after: page;
  }
  .last-section {
    page-break-after: avoid;
    break-after: avoid;
  }
  .doc-title {
    font-size: 14pt;
    font-weight: bold;
    text-align: center;
    text-decoration: underline;
    margin-bottom: 16pt;
    line-height: 1.5;
  }
  .doc-subtitle {
    font-size: 12pt;
    font-weight: bold;
    text-align: center;
    margin-top: -10pt;
    margin-bottom: 14pt;
  }
  p {
    margin-top: 0;
    margin-bottom: 10pt;
    text-align: justify;
    line-height: 1.5;
  }
  .layout-table {
    width: 100%;
    border-collapse: collapse;
    border: none;
    margin-top: 12pt;
    margin-bottom: 12pt;
  }
  .layout-table td {
    border: none;
    padding: 3pt 0;
    vertical-align: top;
    font-family: 'Calibri', 'Arial', sans-serif;
    font-size: 12pt;
    line-height: 1.5;
  }
  .bold { font-weight: bold; }
  .underline { text-decoration: underline; }
  .text-center { text-align: center; }
  .text-right { text-align: right; }
  .text-justify { text-align: justify; }
</style>
</head>
<body>
${pagesHtml}
</body>
</html>`;
}

/**
 * Returns raw CD preview HTML snippet
 */
export function renderCdPreviewHtml(raw: any): string {
  const data = normalizeData(raw);
  const suite = resolveTemplateSuite(data);
  return suite.generateCdHtml(data);
}

/**
 * Builds real single CD .docx file Buffer
 */
export async function buildCdDocx(raw: any): Promise<Buffer> {
  const data = normalizeData(raw);
  const suite = resolveTemplateSuite(data);
  const doc = suite.generateCdDocx(data);
  return await Packer.toBuffer(doc);
}

/**
 * Builds full .zip bundle containing all .docx files
 */
export async function buildDocumentZip(raw: any): Promise<Buffer> {
  const data = normalizeData(raw);
  const suite = resolveTemplateSuite(data);
  const docs = suite.generateDocxBundle(data);

  const zip = new JSZip();
  for (const item of docs) {
    const docBuffer = await Packer.toBuffer(item.doc);
    zip.file(item.name, docBuffer);
  }

  return await zip.generateAsync({
    type: 'nodebuffer',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 }
  });
}
