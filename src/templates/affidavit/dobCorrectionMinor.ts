// src/templates/affidavit/dobCorrectionMinor.ts
// Generated from the original dob_correction_minor.docx. Edit wording/formatting here.
// {{KEY}} tokens are replaced by form values (always UPPERCASE, as in the old Flask app).
// size = half-points (30 = 15pt); after/line = twips (line 240 = single spacing).
import { AffidavitSpec, R, P, BLANK, SIG, PAGEBREAK } from './spec.js';

export const dobCorrectionMinor: AffidavitSpec = {
  key: 'dob_correction_minor',
  title: 'DOB Correction - Minor',
  page: { width: 11906, height: 16838, top: 1440, right: 1440, bottom: 1440, left: 1440 },
  blocks: [
    BLANK(38, 24, 0, 240),
    P([R('AFFIDAVIT FOR DATE OF BIRTH CORRECTION', 'b')], { align: 'center', size: 36, after: 0, line: 240 }),
    BLANK(3, 24, 0, 240),
    P([R('I '), R('{{UPDATE_NAME}}', 'b'), R(' '), R('{{UPDATE_RELATION}}'), R(' '), R('{{FATHER-SPOUSE_NAME}}', 'b'), R(' resident of'), R(' '), R('{{UPDATE_ADDRESS}}', 'b'), R(' '), R('holding Aadhaar number '), R('{{AADHAAR_NUMBER}}', 'b'), R(' '), R('do hereby solemnly affirm and declare as under.')], { size: 28, after: 0, line: 240 }),
    BLANK(1, 28, 0, 240),
    P([R('That I am the resident of the above said address.')], { size: 28, after: 0, line: 240, label: { text: 'I.', align: 'right', left: 644, hanging: 360 } }),
    P([R('That i am parent/legal guardian of the holding Aadhaar number, '), R('{{CHILD_NAME}}', 'b'), R(' Aadhaar Number '), R('{{AADHAAR_NUMBER}}', 'b')], { size: 28, after: 0, line: 240, label: { text: 'II.', align: 'right', left: 644, hanging: 360 } }),
    P([R('That correct date of birth of my child/ward is'), R(' '), R('{{C_DOB}}', 'b')], { size: 28, after: 0, line: 240, label: { text: 'III.', align: 'right', left: 644, hanging: 360 } }),
    P([R('That the '), R('earlier'), R(' recorded date of birth in Aadhaar of my child/ward is'), R(' '), R('{{R_DOB}}', 'b'), R(' '), R('based on'), R('  UIDAI STANDARD FORM'), R(' '), R(' '), R(' '), R('document submitted by me.')], { size: 28, after: 0, line: 240, label: { text: 'IV.', align: 'right', left: 644, hanging: 360 } }),
    P([R('That I have (once) updated my child/ward'), R(' date of birth in Aadhaar')], { size: 28, after: 0, line: 240, label: { text: 'V.', align: 'right', left: 644, hanging: 360 } }),
    P([R('That birth certificate of my child/ward is being provided in support of Do'), R('B'), R(' update'), R(' '), R('request.')], { size: 28, after: 0, line: 240, label: { text: 'VI.', align: 'right', left: 644, hanging: 360 } }),
    P([R('That I wish to get my child/ward date of birth updated in the Aadhaar as'), R(' '), R('{{C_DOB}}', 'b'), R(' '), R('for which I am submitting his/her birth certificate as proof of date of birth.'), R('-')], { size: 28, after: 0, line: 240, label: { text: 'VII.', align: 'right', left: 644, hanging: 360 } }),
    P([R('That I further undertake that my child/ward shall not be eligible for any further updation of date of birth in Aadhaar')], { size: 28, after: 0, line: 240, label: { text: 'VIII.', align: 'right', left: 644, hanging: 360 } }),
    BLANK(1, 28, 0, 240),
    P([R('I undertake that if the document submitted as proof of date of birth is found to be fraudulent/false/forged/non-genuine or my child/ward was not entitled for the said document, the Aadhaar number of my child/ward may be deactivated as per Regulation 28 of the Aadhaar (Enrolment and Update) Regulations, 2016 and I shall be liable to be prosecuted under provisions of the applicable law.')], { size: 28, after: 0, line: 240, label: { text: '1.', align: 'left', left: 360, hanging: 360 } }),
    P([R('I hereby declare that all the information mentioned above is true to the best of my knowledge. In case of any discrepancies, the undersigned will be held responsible.')], { size: 28, after: 0, line: 240, label: { text: '2.', align: 'left', left: 360, hanging: 360 } }),
    BLANK(2, 28, 0, 240),
    SIG([R('Dat'), R(': {{NUM_DATE}}')], [R('Name & Signature of Parent/Guardian of Minor (Deponent)')], { size: 28, after: 0, line: 240 }),
    BLANK(3, 28, 0, 240),
    P([R('(This affidavit may be signed and attested in presence of a Judicial Magistrate or Executive Magistrate/Notary Public)')], { size: 28, after: 0, line: 240 }),
  ],
};
