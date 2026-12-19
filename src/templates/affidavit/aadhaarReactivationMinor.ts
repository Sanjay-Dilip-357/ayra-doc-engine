// src/templates/affidavit/aadhaarReactivationMinor.ts
// Generated from the original aadhaar_reactivation_minor.docx. Edit wording/formatting here.
// {{KEY}} tokens are replaced by form values (always UPPERCASE, as in the old Flask app).
// size = half-points (30 = 15pt); after/line = twips (line 240 = single spacing).
import { AffidavitSpec, R, P, BLANK, SIG, PAGEBREAK } from './spec.js';

export const aadhaarReactivationMinor: AffidavitSpec = {
  key: 'aadhaar_reactivation_minor',
  title: 'Aadhaar Reactivation - Minor (Annexure 3A)',
  page: { width: 11906, height: 16838, top: 1440, right: 1440, bottom: 1440, left: 1440 },
  blocks: [
    BLANK(23, 24, 160, 278),
    P([R('Affidavit for reactivation of Aadhaar', 'bu')], { align: 'center', size: 36, after: 160, line: 278 }),
    BLANK(1, 24, 160, 278),
    P([R('I '), R('{{UPDATE_NAME}}', 'bu'), R(' '), R('{{UPDATE_RELATION}}'), R(' '), R('{{FATHER-SPOUSE_NAME}}', 'bu'), R(' resident VTC: '), R('{{UPDATE_ADDRESS}}'), R(' holding Aadhaar number '), R('{{AADHAAR_NUMBER}}', 'bu'), R(' do hereby solemnly affirm and declare as under: -')], { align: 'both', size: 30, after: 160, line: 278 }),
    P([R('That I am resident of the above said address.')], { align: 'both', size: 28, after: 0, line: 278, label: { text: 'I.', align: 'right', left: 360, hanging: 360 } }),
    P([R('That I am parent/legal guardian of the Aadhaar No '), R('{{CHILD_NAME}}', 'bu'), R(' '), R('holding number '), R('{{AADHAAR_NUMBER}}', 'bu')], { align: 'both', size: 28, after: 0, line: 278, label: { text: 'II.', align: 'right', left: 360, hanging: 360 } }),
    P([R('That I had earlier submitted an invalid document '), R('BIRTH CERTIFICATE', 'bu'), R(' bearing numbe'), R('r '), R('__________________'), R(' '), R('dated '), R('{{CHILD_DOB}}', 'bu'), R(' or provided false information, while enrolment/update through EID '), R('{{EID_NUMBER}}', 'bu'), R(' as '), R('proof of date of birth')], { align: 'both', size: 28, after: 0, line: 278, label: { text: 'III.', align: 'right', left: 360, hanging: 360 } }),
    P([R('That I understand and accepts that submission of such invalid document and false information is a violation of law and legal action may be taken against me for the same under Aadhaar Act and/or any other applicable laws.')], { align: 'both', size: 28, after: 0, line: 278, label: { text: 'IV.', align: 'right', left: 360, hanging: 360 } }),
    P([R('That I sincerely regret this act and tenders an unconditional apology and ensures that such mistake shall not be repeated.')], { align: 'both', size: 28, after: 0, line: 278, label: { text: 'V.', align: 'right', left: 360, hanging: 360 } }),
    P([R('That I humbly seek pardon and request UIDAI to kindly reactivate my child/ward Aadhaar number '), R('{{AADHAAR_NUMBER}}', 'bu'), R(' to enable its continued usage.')], { align: 'both', size: 28, after: 0, line: 278, label: { text: 'VI.', align: 'right', left: 360, hanging: 360 } }),
    P([R('That I undertake to submit only genuine, correct and verifiable proof of date of birth document '), R('BIRTH CERTIFICATE', 'bu'), R(' in support of my request to reactivate my child/ward document Aadhaar.')], { align: 'both', size: 28, after: 0, line: 278, label: { text: 'VII.', align: 'right', left: 360, hanging: 360 } }),
    P([R('The I further undertake that my child/ward shall not be eligible for any further updation of date of birth in Aadhaar.')], { align: 'both', size: 28, after: 160, line: 278, label: { text: 'VIII.', align: 'right', left: 360, hanging: 360 } }),
    BLANK(1, 28, 160, 278),
    P([R('I undertake that if the document submitted as proof of date of birth is found to be fraudulent/false/forged/non-genuine or my child/ward was not entitled for the same, Aadhaar number of my child/ward may again be deactivated as per Regulation 28 of the Aadhaar (Enrolment and Update) Regulations, 2016 and I shall be liable to be prosecuted under provisions of the applicable laws.')], { size: 28, after: 0, line: 240, label: { text: '2.', align: 'left', left: 360, hanging: 360 } }),
    P([R('I hereby declare that all the information mentioned above is true to the best of my knowledge. In case of any discrepancies if arises, the undersigned will be held responsible.')], { size: 28, after: 0, line: 240, label: { text: '3.', align: 'left', left: 360, hanging: 360 } }),
    BLANK(1, 30, 160, 278),
    P([R('Date'), R('\t'), R('\t'), R('\t'), R('Name & Signature of Parent/Guardian of Minor (Deponent)')], { align: 'both', size: 28, after: 160, line: 278 }),
    BLANK(1, 28, 160, 278),
    P([R('(This affidavit may be signed and attested in presence of a Judicial Magistrate or Executive Magistrate/Notary Public)')], { align: 'both', size: 28, after: 160, line: 278 }),
  ],
};
