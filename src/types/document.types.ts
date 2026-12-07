export interface DocumentVariables {
  OLD_NAME?: string;
  NEW_NAME?: string;
  UPDATE_RELATION?: string;
  'FATHER-SPOUSE_NAME'?: string;
  FATHER_SPOUSE_NAME?: string;
  WIFE_OF?: string;
  SPOUSE_NAME1?: string;
  UPDATE_ADDRESS?: string;
  GENDER_UPDATE?: string;
  CAST_UPDATE?: string;
  PHONE_UPDATE?: string;
  EMAIL_UPDATE?: string;
  NUM_DATE?: string;
  ALPHA_DATE?: string;
  WITNESS_NAME1?: string;
  WITNESS_ADDRESS1?: string;
  WITNESS_PHONE1?: string;
  WITNESS_NAME2?: string;
  WITNESS_ADDRESS2?: string;
  WITNESS_PHONE2?: string;

  // Minor-Specific Fields
  FATHER_MOTHER_NAME?: string;
  'FATHER-MOTHER_NAME'?: string;
  SON_DAUGHTER?: string;
  'SON-DAUGHTER'?: string;
  UPDATE_AGE?: string;
  HE_SHE?: string;
  CHILD_DOB?: string;
  BIRTH_PLACE?: string;

  [key: string]: any;
}

export interface NormalizedData {
  oldName: string;
  newName: string;
  relation: string;
  fatherSpouseName: string;
  wifeOf: string;
  spouseName1: string;
  address: string;
  gender: string;
  cast: string;
  phone: string;
  email: string;
  numDate: string;
  alphaDate: string;
  witnessName1: string;
  witnessAddress1: string;
  witnessPhone1: string;
  witnessName2: string;
  witnessAddress2: string;
  witnessPhone2: string;

  // Minor-Specific Normalized Fields
  fatherMotherName: string;
  sonDaughter: string;
  age: string;
  heShe: string;
  dob: string;
  birthPlace: string;
  parentDetails: string;
}

export function normalizeData(vars: DocumentVariables = {}): NormalizedData {
  const fatherMotherName = (
    vars.FATHER_MOTHER_NAME ||
    vars['FATHER-MOTHER_NAME'] ||
    vars.fatherMotherName ||
    'GUARDIAN NAME'
  ).toUpperCase().trim();

  const relation = vars.UPDATE_RELATION || vars.relation || 'S/o';
  const fatherSpouseName = (
    vars['FATHER-SPOUSE_NAME'] ||
    vars.FATHER_SPOUSE_NAME ||
    vars.fatherSpouseName ||
    'FATHER/SPOUSE NAME'
  ).toUpperCase().trim();

  const wifeOf = vars.WIFE_OF || vars.wifeOf || '';
  const spouseName1 = (vars.SPOUSE_NAME1 || vars.spouseName1 || '').toUpperCase().trim();
  const spouseClause = wifeOf && spouseName1 ? ` ${wifeOf.trim()} ${spouseName1}` : '';

  const parentDetails = `${fatherMotherName} ${relation} ${fatherSpouseName}${spouseClause}`.trim();

  return {
    oldName: (vars.OLD_NAME || vars.oldName || 'OLD NAME').toUpperCase().trim(),
    newName: (vars.NEW_NAME || vars.newName || 'NEW NAME').toUpperCase().trim(),
    relation,
    fatherSpouseName,
    wifeOf,
    spouseName1,
    address: (vars.UPDATE_ADDRESS || vars.address || 'CURRENT ADDRESS').toUpperCase().trim(),
    gender: (vars.GENDER_UPDATE || vars.gender || 'GENDER').toUpperCase().trim(),
    cast: (vars.CAST_UPDATE || vars.cast || 'RELIGION/CAST').toUpperCase().trim(),
    phone: vars.PHONE_UPDATE || vars.phone || '9876543210',
    email: vars.EMAIL_UPDATE || vars.email || 'applicant@example.com',
    numDate: vars.NUM_DATE || vars.numDate || new Date().toLocaleDateString('en-GB'),
    alphaDate:
      vars.ALPHA_DATE ||
      vars.alphaDate ||
      new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
    witnessName1: (vars.WITNESS_NAME1 || vars.witnessName1 || 'WITNESS 1 NAME').toUpperCase().trim(),
    witnessAddress1: (vars.WITNESS_ADDRESS1 || vars.witnessAddress1 || 'WITNESS 1 ADDRESS').toUpperCase().trim(),
    witnessPhone1: vars.WITNESS_PHONE1 || vars.witnessPhone1 || '9845012345',
    witnessName2: (vars.WITNESS_NAME2 || vars.witnessName2 || 'WITNESS 2 NAME').toUpperCase().trim(),
    witnessAddress2: (vars.WITNESS_ADDRESS2 || vars.witnessAddress2 || 'WITNESS 2 ADDRESS').toUpperCase().trim(),
    witnessPhone2: vars.WITNESS_PHONE2 || vars.witnessPhone2 || '9845067890',

    // Minor fields
    fatherMotherName,
    sonDaughter: vars.SON_DAUGHTER || vars['SON-DAUGHTER'] || vars.sonDaughter || 'son',
    age: String(vars.UPDATE_AGE || vars.age || '10'),
    heShe: vars.HE_SHE || vars.heShe || 'he',
    dob: vars.CHILD_DOB || vars.dob || '15/08/2014',
    birthPlace: (vars.BIRTH_PLACE || vars.birthPlace || 'BANGALORE').toUpperCase().trim(),
    parentDetails,
  };
}