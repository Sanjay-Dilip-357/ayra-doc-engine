// src/templates/affidavit/passportNameChangeMinor.ts
// Generated from the original passport_name_change_minor.docx. Edit wording/formatting here.
// {{KEY}} tokens are replaced by form values (always UPPERCASE, as in the old Flask app).
// size = half-points (30 = 15pt); after/line = twips (line 240 = single spacing).
import { AffidavitSpec, R, P, BLANK, SIG, PAGEBREAK } from './spec.js';

export const passportNameChangeMinor: AffidavitSpec = {
  key: 'passport_name_change_minor',
  title: 'Passport Name Change - Minor',
  page: { width: 12240, height: 15840, top: 1440, right: 1800, bottom: 1440, left: 1800 },
  blocks: [
    BLANK(27, 28, 0, 240),
    P([R('AFFIDAVIT FOR CHANGE OF NAME OF MINOR CHI', 'bu'), R('LD', 'bu')], { align: 'center', size: 36, after: 0, line: 240 }),
    BLANK(1, 28, 0, 240),
    P([R('I, the undersigned '), R('{{UPDATE_NAME}}', 'b'), R(' '), R('{{UPDATE_RELATION}}'), R(' '), R('{{FATHER-SPOUSE_NAME}}', 'b'), R(' resident of '), R('{{UPDATE_ADDRESS}}', 'b'), R(', ', 'b'), R('have changed the name of my minor '), R('{{SON-DAUGHTER}}'), R(' From '), R('{{OLD_NAME}}', 'b'), R(' to '), R('{{NEW_NAME}}', 'b'), R(' aged '), R('{{UPDATE_AGE}}', 'b'), R(' years and '), R('{{HE_SHE}}'), R(' shall hereafter be known as '), R('{{NEW_NAME}}', 'b'), R(' for al purposes.')], { size: 28, after: 0, line: 240 }),
    BLANK(1, 28, 0, 240),
    P([R('Continued-2')], { align: 'right', size: 28, after: 0, line: 240 }),
    PAGEBREAK(),
    P([R('-2-')], { align: 'center', size: 28, after: 0, line: 240 }),
    BLANK(1, 28, 0, 240),
    P([R('Do hereby solemnly affirm and state on Oath as follows'), R(':-')], { size: 28, after: 0, line: 240 }),
    BLANK(1, 28, 0, 240),
    P([R('That I have changed my (child name) from '), R('{{OLD_NAME}}', 'b'), R(' ', 'b'), R('(Name of child'), R(' a'), R('s per birth) to '), R('{{NEW_NAME}}', 'b'), R(' ', 'b'), R('(proposed New'), R(' '), R('Name of child)')], { size: 28, after: 0, line: 240, label: { text: 'a)', align: 'left', left: 360, hanging: 360 } }),
    P([R('That I am producing this Affidavit for the purpose of evidence for '), R('{{HIS_HER}}'), R(' '), R('Name.')], { size: 28, after: 0, line: 240, label: { text: 'b)', align: 'left', left: 360, hanging: 360 } }),
    P([R('That both Names '), R('{{NEW_NAME}}', 'b'), R(' and '), R('{{OLD_NAME}}', 'b'), R(' ', 'b'), R('pertain to one'), R(' '), R('and the same person.'), R(' '), R('That '), R('{{HIS_HER}}'), R(' date of birth is '), R('{{CHILD_DOB}}.', 'b')], { size: 28, after: 0, line: 240, label: { text: 'c)', align: 'left', left: 360, hanging: 360 } }),
    P([R('That '), R('{{HE_SHE}}'), R(' will at all times hereafter in all records/ deeds and writing and'), R(' '), R('in all proceedings dealing with transactions, private as well as under all'), R(' '), R('occasions '), R('what so ever'), R(' be known as only '), R('{{NEW_NAME}}', 'b'), R(' (New'), R(' '), R('Name)')], { size: 28, after: 0, line: 240, label: { text: 'd)', align: 'left', left: 360, hanging: 360 } }),
    P([R('That what is stated above is true and correct to best of my knowledge,'), R(' '), R('information and belief. Nothing material has been concealed there'), R(' '), R('from.')], { size: 28, after: 0, line: 240, label: { text: 'e)', align: 'left', left: 360, hanging: 360 } }),
    BLANK(2, 28, 0, 240),
    P([R('Date'), R(':'), R(' '), R('{{NUM_DATE}}', 'b')], { size: 28, after: 0, line: 240 }),
    P([R('Place: '), R('BENGALURU', 'b'), R('  ', 'b'), R('')], { size: 28, after: 0, line: 240 }),
    BLANK(1, 28, 0, 240),
    P([R('Signature of Deponent', 'b')], { align: 'right', size: 28, after: 0, line: 240 }),
    BLANK(2, 28, 0, 240),
    P([R('VERIFICATION', 'bu')], { align: 'center', size: 28, after: 0, line: 240 }),
    BLANK(1, 28, 0, 240),
    P([R('I, the Deponent above named, do hereby solemnly declare and verify that')], { size: 28, after: 0, line: 240 }),
    P([R('the contents of the above Affidavit are true to the best of my knowledge and'), R(' '), R('belief'), R(' and nothing has been concealed or suppressed there from.')], { size: 28, after: 0, line: 240 }),
    BLANK(4, 28, 0, 240),
    P([R('Signature of Deponent', 'b')], { align: 'right', size: 28, after: 0, line: 240 }),
  ],
};
