
// Transform input row into Moodle CSV row according to rules

export function extractCohortFromRegNo(regNo) {
  // Attempt heuristic: find year and then subsequent alpha parts to form cohort
  // Example: UJ/EX/2025/CTM/B1/017 -> take CTM and B1 -> ctm_b1 (lowercase, remove non-word)
  // Example: UJ/EX/2025/A/017 -> take A and year -> a_2025
  if (!regNo) return null;
  const parts = regNo.split('/').map(p => p.trim()).filter(Boolean);
  const yearIndex = parts.findIndex(p => /\d{4}/.test(p));
  if (yearIndex === -1) return null;
  const cohortParts = parts.slice(yearIndex + 1).filter(p => /[A-Za-z0-9]/.test(p));
  if (cohortParts.length === 0) return null;
  if (cohortParts.length === 1) {
    // Single cohort part: output as 'a_2025'
    return `${cohortParts[0].replace(/[^A-Za-z0-9]/g, '').toLowerCase()}_${parts[yearIndex]}`;
  }
  // Two or more cohort parts: output as 'ctm_b1'
  const take = cohortParts.slice(0, 2).map(p => p.replace(/[^A-Za-z0-9]/g, '').toLowerCase()).join('_');
  return take || null;
}

export function makeUsername(regNo) {
  // Extract year and code parts: remove non-alphanumeric, then try to keep year+codes
  // We'll remove leading alpha prefix like UJ/EX/ then concatenate remaining parts
  if (!regNo) return '';
  const clean = regNo.replace(/\s+/g, '').replace(/[^A-Za-z0-9]/g, '/');
  const parts = clean.split('/').filter(Boolean);
  // look for year
  const yearPart = parts.find(p => /\d{4}/.test(p));
  if (!yearPart) {
    // fallback: use whole regNo without slashes
    return regNo.replace(/[^A-Za-z0-9]/g, '').toLowerCase();
  }
  const yearIndex = parts.indexOf(yearPart);
  const afterYear = parts.slice(yearIndex + 1).map(p => p.replace(/[^A-Za-z0-9]/g, ''));
  const username = (yearPart + afterYear.join('')).toLowerCase();
  return username;
}


export function makePassword(nic) {
  if (!nic || String(nic).trim() === '') return randomPassword(8);
  const s = String(nic).trim();
  const last4 = s.slice(-4);
  return `Praj#${last4}`;
}

export function randomPassword(length = 8) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let pwd = '';
  for (let i = 0; i < length; i++) {
    pwd += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return pwd;
}

export function makeLastname(prefix, name) {
  const p = prefix ? String(prefix).trim() : '';
  const n = name ? String(name).trim() : '';
  return `${p}${p ? ' ' : ''}${n}`.trim();
}

export function transformRow(row, cohortOverride = null) {
  const reg = String(row['Reg.No'] || '').trim();
  const prefix = row['prefix'] || row['Prefix'] || '';
  const name = row['Name'] || '';
  const email = row['Email'] || '';
  const phone = row['Phone Number'] || row['Phone'] || '';
  const nic = row['NIC'] || '';

  const firstname = reg;
  const username = makeUsername(reg);
  const password = randomPassword(8);
  const lastname = makeLastname(prefix, name);
  const idnumber = nic ? String(nic).trim() : null;
  const cohort1 = cohortOverride || extractCohortFromRegNo(reg);

  const out = {
    firstname,
    username,
    password,
    lastname,
    email,
    phone1: phone
  };
  if (idnumber) out.idnumber = idnumber;
  if (cohort1) out.cohort1 = cohort1;
  return out;
}
