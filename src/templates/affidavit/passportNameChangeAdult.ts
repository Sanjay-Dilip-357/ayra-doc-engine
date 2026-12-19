// src/templates/affidavit/passportNameChangeAdult.ts
// Generated from the original passport_name_change_adult.docx. Edit wording/formatting here.
// {{KEY}} tokens are replaced by form values (always UPPERCASE, as in the old Flask app).
// size = half-points (30 = 15pt); after/line = twips (line 240 = single spacing).
import { AffidavitSpec, R, P, BLANK, SIG, PAGEBREAK } from './spec.js';

export const passportNameChangeAdult: AffidavitSpec = {
  key: 'passport_name_change_adult',
  title: 'Passport Name Change - Adult',
  page: { width: 11906, height: 16838, top: 1440, right: 1440, bottom: 1440, left: 1440 },
  blocks: [
    BLANK(21, 28, 160, 259),
    P([R('AFFIDAVIT FOR CHANGE IN NAME/DEED POOL/ SWORN AFFIDAVIT', 'bu')], { align: 'center', size: 32, after: 160, line: 259 }),
    P([R('By this deed I, the undersigned '), R('{{NEW_NAME}}', 'b'), R(' ', 'b'), R('(New Name) previously called'), R(' '), R('{{OLD_NAME}}', 'b'), R(' ', 'b'), R('(Old Name), '), R(' aged', 'b'), R(' ', 'b'), R('{{UPDATE_AGE}}', 'b'), R(' ', 'b'), R('years,'), R(' ', 'b'), R('{{UPDATE_RELATION}}', 'b'), R(' '), R('{{FATHER-SPOUSE_NAME}}', 'b'), R(', Resident of '), R('{{UPDATE_ADDRESS}}', 'b'), R(', solemnly declare:')], { align: 'both', size: 28, after: 160, line: 259 }),
    BLANK(1, 28, 160, 259),
    P([R('That for and on behalf of myself and my spouse, children and remitter issue, I wholly renounce / relinquish and abandon the use of my former name / surname of '), R('{{OLD_NAME}}', 'b'), R(' ', 'b'), R('in place thereof, I do hereby assume from this date the name /surname'), R(' ', 'b'), R('{{NEW_NAME}}', 'b'), R(' ', 'b'), R('so that I and my spouse, children and remitter issue may hereafter be called, known and distinguished not by my former name/ surname'), R(' ', 'b'), R('{{OLD_NAME}}', 'b'), R(' ', 'b'), R('but assumed name/surname of  '), R('{{NEW_NAME}}', 'b'), R('.', 'b')], { align: 'both', size: 28, after: 0, line: 259, label: { text: '1.', align: 'left', left: 360, hanging: 360 } }),
    P([R('That for the purpose of evidencing such my determination declare that I shall at all times hereafter in all records, deeds and writings and in all proceedings, dealings and transactions, private as well as upon all occasions whatsoever, use and sign the name '), R('{{NEW_NAME}}', 'b'), R(' ', 'b'), R('as my name/ surname in place and in substitution of my former name/surname '), R('{{OLD_NAME}}', 'b'), R('.')], { align: 'both', size: 28, after: 0, line: 259, label: { text: '2.', align: 'left', left: 360, hanging: 360 } }),
    P([R('That I expressly authorize and request all persons in general and relatives and friends in particular, at all times hereafter to designate and address me, my spouse, my children and remitter issue by such assumed name/surname of'), R(' '), R('{{NEW_NAME}}', 'b'), R('.', 'b')], { align: 'both', size: 28, after: 0, line: 259, label: { text: '3.', align: 'left', left: 360, hanging: 360 } }),
    P([R('In witness whereof I have hereunto subscribed my former and adopted name / surname of '), R('{{OLD_NAME}}', 'b'), R('  ', 'b'), R('and'), R(' ', 'b'), R('{{NEW_NAME}}', 'b'), R(', affix my signature and seal, if any, this '), R('{{ALPHA_DATE}}', 'b'), R('.')], { align: 'both', size: 28, after: 160, line: 259, label: { text: '4.', align: 'left', left: 360, hanging: 360 } }),
    BLANK(1, 28, 160, 259),
    P([R('Signed sealed & delivered by the above name')], { align: 'right', size: 28, after: 160, line: 259 }),
    BLANK(1, 28, 160, 259),
    SIG([R('Date: ', 'b'), R('{{NUM_DATE}}', 'b')], [R('   '), R('                 '), R('Former name:'), R(' ', 'b'), R('{{OLD_NAME}}', 'b')], { size: 28, after: 160, line: 259 }),
    BLANK(1, 28, 160, 259),
    P([R('In the presence of')], { size: 28, after: 160, line: 259 }),
    P([R('Name:…'), R('………………………')], { size: 28, after: 160, line: 259 }),
    P([R('Address:…'), R('……………………')], { size: 28, after: 160, line: 259 }),
  ],
};
