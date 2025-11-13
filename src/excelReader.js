import xlsx from 'xlsx';
import fs from 'fs';

export function readExcel(filePath) {
  if (!fs.existsSync(filePath)) throw new Error(`Input file not found: ${filePath}`);
  const workbook = xlsx.readFile(filePath, {cellDates: true});
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  const rows = xlsx.utils.sheet_to_json(sheet, {defval: ''});
  return rows;
}
