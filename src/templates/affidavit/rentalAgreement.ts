// src/templates/affidavit/rentalAgreement.ts
// DRAFT rental agreement. Review and edit the wording for your own use before relying on it.
// Blank lines (______) are left for the operator to fill in by hand after printing.
import { AffidavitSpec, R, P, BLANK, SIG } from './spec.js';

export const rentalAgreement: AffidavitSpec = {
  key: 'rental_agreement',
  title: 'Rental Agreement',
  page: { width: 11906, height: 16838, top: 1440, right: 1440, bottom: 1440, left: 1440 },
  blocks: [
    BLANK(10, 24, 0, 240),
    P([R('RENTAL AGREEMENT', 'bu')], { align: 'center', size: 32, after: 240, line: 276 }),
    P([R('This Rental Agreement is made and executed at Bengaluru on this '), R('{{NUM_DATE}}', 'b'), R(', by and between:')], { align: 'both', size: 24, after: 160, line: 276 }),
    P([R('{{LANDLORD_NAME}}', 'b'), R(', hereinafter called the "LANDLORD" (which expression shall, where the context so admits, include his/her heirs, executors, administrators and assigns) of the ONE PART;')], { align: 'both', size: 24, after: 160, line: 276 }),
    P([R('AND', 'b')], { align: 'center', size: 24, after: 160, line: 276 }),
    P([R('{{TENANT_NAME}}', 'b'), R(', hereinafter called the "TENANT" (which expression shall, where the context so admits, include his/her heirs, executors, administrators and assigns) of the OTHER PART.')], { align: 'both', size: 24, after: 160, line: 276 }),
    P([R('WHEREAS the Landlord is the absolute owner of the premises situated at '), R('{{UPDATE_ADDRESS}}', 'b'), R(' (hereinafter called the "SCHEDULED PREMISES"), and the Tenant has approached the Landlord to take the same on rent, and the Landlord has agreed to let out the same on the following terms and conditions:')], { align: 'both', size: 24, after: 200, line: 276 }),
    P([R('NOW THIS AGREEMENT WITNESSETH AS FOLLOWS:', 'b')], { size: 24, after: 160, line: 276 }),
    P([R('The tenancy shall commence on '), R('{{NUM_DATE}}', 'b'), R(' and shall continue for a period of ______ months, unless terminated earlier in accordance with this Agreement.')], { align: 'both', size: 24, after: 120, line: 276, label: { text: '1.', align: 'left', left: 440, hanging: 440 } }),
    P([R('The Tenant shall pay the Landlord a monthly rent of Rs. '), R('{{RENT_AMOUNT}}', 'b'), R('/- (Rupees ______________________ only), payable on or before the ____ day of each calendar month.')], { align: 'both', size: 24, after: 120, line: 276, label: { text: '2.', align: 'left', left: 440, hanging: 440 } }),
    P([R('The Tenant has paid a refundable interest-free security deposit of Rs. ____________/- to the Landlord, which shall be returned at the time of vacating the premises after deducting any dues or the cost of damage beyond normal wear and tear.')], { align: 'both', size: 24, after: 120, line: 276, label: { text: '3.', align: 'left', left: 440, hanging: 440 } }),
    P([R('The Tenant shall use the premises only for residential purposes and shall not sub-let, assign or part with possession of the premises or any part thereof without the prior written consent of the Landlord.')], { align: 'both', size: 24, after: 120, line: 276, label: { text: '4.', align: 'left', left: 440, hanging: 440 } }),
    P([R('The Tenant shall pay electricity, water and other utility charges as per actual consumption, and the maintenance charges (if any) of Rs. ________/- per month.')], { align: 'both', size: 24, after: 120, line: 276, label: { text: '5.', align: 'left', left: 440, hanging: 440 } }),
    P([R('The Tenant shall keep the premises in good and tenantable condition and shall not make any structural alteration without the written consent of the Landlord.')], { align: 'both', size: 24, after: 120, line: 276, label: { text: '6.', align: 'left', left: 440, hanging: 440 } }),
    P([R('Either party may terminate this tenancy by giving ______ month(s) prior written notice to the other party.')], { align: 'both', size: 24, after: 120, line: 276, label: { text: '7.', align: 'left', left: 440, hanging: 440 } }),
    P([R('The Landlord or his authorised representative shall have the right to inspect the premises at reasonable times after giving prior notice to the Tenant.')], { align: 'both', size: 24, after: 120, line: 276, label: { text: '8.', align: 'left', left: 440, hanging: 440 } }),
    P([R('On expiry or termination of the tenancy, the Tenant shall peacefully hand over vacant possession of the premises to the Landlord in the same condition as received, ordinary wear and tear excepted.')], { align: 'both', size: 24, after: 120, line: 276, label: { text: '9.', align: 'left', left: 440, hanging: 440 } }),
    P([R('The rent shall be increased by ______ % after every ______ months of tenancy.')], { align: 'both', size: 24, after: 120, line: 276, label: { text: '10.', align: 'left', left: 440, hanging: 440 } }),
    BLANK(1, 24, 120, 276),
    P([R('IN WITNESS WHEREOF the parties have signed this Agreement on the day, month and year first above written.')], { align: 'both', size: 24, after: 360, line: 276 }),
    SIG([R('LANDLORD', 'b')], [R('TENANT', 'b')], { size: 24, after: 0, line: 276 }),
    BLANK(3, 24, 120, 276),
    P([R('WITNESSES:', 'b')], { size: 24, after: 160, line: 276 }),
    P([R('1. Name: ………………………………  Signature: ………………………')], { size: 24, after: 160, line: 276 }),
    P([R('2. Name: ………………………………  Signature: ………………………')], { size: 24, after: 160, line: 276 }),
  ],
};
