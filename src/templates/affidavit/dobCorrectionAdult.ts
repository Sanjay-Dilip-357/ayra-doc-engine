// src/templates/affidavit/dobCorrectionAdult.ts
// Generated from the original dob_correction_adult.docx. Edit wording/formatting here.
// {{KEY}} tokens are replaced by form values (always UPPERCASE, as in the old Flask app).
// size = half-points (30 = 15pt); after/line = twips (line 240 = single spacing).
import { AffidavitSpec, R, P, BLANK, SIG, PAGEBREAK } from './spec.js';

export const dobCorrectionAdult: AffidavitSpec = {
  key: 'dob_correction_adult',
  title: 'DOB Correction - Adult',
  page: { width: 11906, height: 16838, top: 1440, right: 1440, bottom: 1440, left: 1440 },
  blocks: [
    BLANK(22, 24, 160, 278),
    P([R(' ', 'b'), R('Affidavit for date of birth updation', 'bu')], { align: 'center', size: 36, after: 0, line: 240 }),
    BLANK(1, 36, 0, 240),
    P([R('I,', 'b'), R(' ', 'b'), R('{{UPDATE_NAME}}', 'b'), R(' ', 'b'), R('{{UPDATE_RELATION}}'), R(' '), R('{{FATHER-SPOUSE_NAME}}', 'b'), R(' ', 'b'), R('resident'), R(' at '), R('{{UPDATE_ADDRESS}}', 'b'), R('.', 'b'), R(' ', 'b'), R('Holding Aadhaar number'), R(' '), R('{{AADHAAR_NUMBER}}', 'bu'), R(' do'), R(' hereby solemnly affirm and declare as under:'), R('-')], { size: 30, after: 0, line: 240 }),
    BLANK(2, 30, 0, 240),
    P([R('That I am the resident of the above said address.')], { size: 30, after: 0, line: 240, label: { text: 'I.', align: 'right', left: 360, hanging: 360 } }),
    P([R('That my correct date of birth is '), R('{{C_DOB}}', 'bu'), R('', 'bu')], { size: 30, after: 0, line: 240, label: { text: 'II.', align: 'right', left: 360, hanging: 360 } }),
    P([R('That the earlier recorded date'), R(' O'), R('f birth is'), R(' '), R('{{R_DOB}}', 'bu'), R(' A'), R('adhaar is based'), R(' '), R('on'), R(' '), R('______________'), R(' ', 'b'), R('submitted by me.')], { size: 30, after: 0, line: 240, label: { text: 'III.', align: 'right', left: 360, hanging: 360 } }),
    P([R('That I have (once) updated my date of birth in Aadhaar.')], { size: 30, after: 0, line: 240, label: { text: 'IV.', align: 'right', left: 360, hanging: 360 } }),
    P([R('That currently a corrected version of the same document as mentioned in (iii) above / birth certificate (choose as applicable) is being provided in support of '), R('DoB'), R(' update request.')], { size: 30, after: 0, line: 240, label: { text: 'V.', align: 'right', left: 360, hanging: 360 } }),
    P([R('That I wish to get my date of birth updated in the Aadhaar as'), R(' '), R('{{C_DOB}}', 'bu'), R(' '), R('fo'), R('r which I am submitting'), R(' ', 'b'), R('BIRTH CERTIFICATE', 'bu'), R(' proof of date of birth.')], { size: 30, after: 0, line: 240, label: { text: 'VI.', align: 'right', left: 360, hanging: 360 } }),
    P([R('That I further undertake that I shall not be eligible for any further updation of my date of birth in Aadhaar.')], { size: 30, after: 0, line: 240, label: { text: 'VII.', align: 'right', left: 360, hanging: 360 } }),
    BLANK(1, 30, 0, 240),
    P([R('I undertake that if the document submitted as proof of date of birth is found to be fraudulent/false/forged/non-genuine or I was not entitled for the said document, my Aadhaar number may be deactivated as per Regulation 28 of the Aadhaar (Enrolment and Update) Regulations, 2016 and I shall be liable to be prosecuted under provisions of the applicable law.')], { size: 30, after: 0, line: 240, label: { text: '3.', align: 'left', left: 360, hanging: 360 } }),
    P([R('I hereby declare that all the information mentioned above is true to the best of my knowledge. In case of any discrepancies, the undersigned will be held responsible.')], { size: 30, after: 0, line: 240, label: { text: '4.', align: 'left', left: 360, hanging: 360 } }),
    BLANK(1, 30, 0, 240),
    SIG([R('DATE:  '), R('{{NUM_DATE}}')], [R('Name & Signature of Resident (Deponent)')], { size: 30, after: 160, line: 278 }),
    BLANK(1, 30, 160, 278),
    P([R('(This affidavit may be signed and attested in presence of a Judicial         Magistrate or Executive Magistrate/Notary Public)')], { size: 30, after: 160, line: 278 }),
  ],
};
