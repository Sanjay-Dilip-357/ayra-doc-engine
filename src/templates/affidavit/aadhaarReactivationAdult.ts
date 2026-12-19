// src/templates/affidavit/aadhaarReactivationAdult.ts
// Generated from the original aadhaar_reactivation_adult.docx. Edit wording/formatting here.
// {{KEY}} tokens are replaced by form values (always UPPERCASE, as in the old Flask app).
// size = half-points (30 = 15pt); after/line = twips (line 240 = single spacing).
import { AffidavitSpec, R, P, BLANK, SIG, PAGEBREAK } from './spec.js';

export const aadhaarReactivationAdult: AffidavitSpec = {
  key: 'aadhaar_reactivation_adult',
  title: 'Aadhaar Reactivation - Adult (Annexure 3)',
  page: { width: 11906, height: 16838, top: 1440, right: 1440, bottom: 1440, left: 1440 },
  blocks: [
    BLANK(3, 30, 0, 240),
    BLANK(3, 30, 160, 278),
    BLANK(17, 24, 160, 278),
    P([R(' ', 'b'), R('Affidavit for reactivation of Aadhaar', 'bu')], { align: 'center', size: 36, after: 0, line: 240 }),
    BLANK(1, 36, 0, 240),
    P([R('I,  ', 'b'), R('{{UPDATE_NAME}}', 'b'), R(' ', 'b'), R('{{UPDATE_RELATION}}'), R(' '), R('{{FATHER-SPOUSE_NAME}}', 'b'), R(' ', 'b'), R('resident of'), R(' ', 'b'), R('{{UPDATE_ADDRESS}}', 'b'), R(' ', 'b'), R('holding Aadhaar Number:'), R(' ', 'b'), R('{{AADHAAR_NUMBER}}', 'bu'), R(' '), R(' hereby solemnly affirm and declare as under: -')], { size: 30, after: 0, line: 240 }),
    BLANK(1, 30, 0, 240),
    P([R('That I am resident of the above said address.')], { size: 30, after: 0, line: 240, label: { text: '1.', align: 'left', left: 360, hanging: 360 } }),
    BLANK(1, 30, 0, 240),
    P([R('That I had earlier submitted an invalid document'), R(' '), R('BIRTH CERTIFICATE', 'bu'), R(' '), R('bearing'), R(' '), R('number '), R('__________________ '), R('dated'), R(' __________________ '), R('and provided false'), R(' '), R('information, while enrolment/update through EID number '), R('{{EID_NUMBER}}', 'bu'), R('.   as proof of'), R(' '), R('date of birth'), R('.')], { align: 'both', size: 30, after: 0, line: 240, label: { text: 'I.', align: 'right', left: 644, hanging: 360 } }),
    P([R('That I understand and accept that submission of such invalid document and false information is a violation of law and legal action may be taken against me for the same under Aadhaar Act and/or any other applicable laws.')], { align: 'both', size: 30, after: 0, line: 240, label: { text: 'II.', align: 'right', left: 644, hanging: 360 } }),
    P([R('That I sincerely regret this act and tenders an unconditional apology and ensures that such mistake shall not be repeated.')], { align: 'both', size: 30, after: 0, line: 240, label: { text: 'III.', align: 'right', left: 644, hanging: 360 } }),
    P([R('That I humbly seek pardon and request UIDAI to kindly reactivate my Aadhaar number '), R('{{AADHAAR_NUMBER}}', 'bu'), R(' to'), R(' enable its continued usage.')], { align: 'both', size: 30, after: 0, line: 240, label: { text: 'IV.', align: 'right', left: 644, hanging: 360 } }),
    P([R('That I undertake to submit only genuine, correct and verifiable proof of date of birth document'), R(' '), R('BIRTH CERTIFICATE', 'bu'), R(' in support of my request to reactivate my Aadhaar.')], { align: 'both', size: 30, after: 0, line: 240, label: { text: 'V.', align: 'right', left: 644, hanging: 360 } }),
    P([R('The I further undertake that I shall not be eligible for any further updation of my date of birth in Aadhaar.')], { align: 'both', size: 30, after: 0, line: 240, label: { text: 'VI.', align: 'right', left: 644, hanging: 360 } }),
    BLANK(1, 30, 0, 240),
    P([R('I undertake that if the document submitted as proof of date of birth is found to be fraudulent/false/forged/non-genuine or I was not entitled for the said document, my Aadhaar number may again be deactivated as per Regulation 28 of the Aadhaar (Enrolment and Update) Regulations, 2016 and I shall be liable to be prosecuted under provisions of the applicable laws.')], { align: 'both', size: 30, after: 0, line: 240, label: { text: '2.', align: 'left', left: 360, hanging: 360 } }),
    BLANK(1, 30, 0, 240),
    P([R('I hereby declare that all the information mentioned above is true to the best of my knowledge. In case of any discrepancies if arises, the undersigned will be held responsible.')], { align: 'both', size: 30, after: 0, line: 240, label: { text: '3.', align: 'left', left: 360, hanging: 360 } }),
    BLANK(1, 30, 160, 278),
    SIG([R('DATE: '), R('{{NUM_DATE}}')], [R('Name & Signature of Resident (Deponent)')], { size: 30, after: 160, line: 278 }),
    P([R('(This affidavit may be signed and attested in presence of a Judicial         Magistrate or Executive Magistrate/Notary Public)')], { align: 'both', size: 30, after: 160, line: 278 }),
  ],
};
