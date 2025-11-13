import validator from 'validator';

export function validateRow(row, rowIndex) {
  const errors = [];
  // Required: Reg.No, Full Name, Name, Phone Number, Email
  if (!row['Reg.No'] || String(row['Reg.No']).trim() === '') errors.push('Reg.No is required');
  if (!row['Full Name'] || String(row['Full Name']).trim() === '') errors.push('Full Name is required');
  if (!row['Name'] || String(row['Name']).trim() === '') errors.push('Name is required');
  if (!row['Phone Number'] || String(row['Phone Number']).trim() === '') errors.push('Phone Number is required');
  if (!row['Email'] || String(row['Email']).trim() === '') errors.push('Email is required');

  // Email format
  if (row['Email'] && !validator.isEmail(String(row['Email']))) errors.push('Invalid email format');

  // Phone: allow digits, +, -, spaces; require 7-15 digits
  if (row['Phone Number']) {
    const digits = String(row['Phone Number']).replace(/[^0-9]/g, '');
    if (digits.length < 7 || digits.length > 15) errors.push('Invalid phone number');
  }

  // NIC optional but if present, basic length check
  if (row['NIC'] && String(row['NIC']).trim().length < 4) errors.push('NIC too short');

  return errors;
}
