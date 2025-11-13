import { createObjectCsvWriter } from 'csv-writer';

export async function writeCsv(filePath, rows) {
  if (!rows || rows.length === 0) {
    throw new Error('No rows to write');
  }
  // determine header keys based on presence in first row
  const sample = rows[0];
  const header = Object.keys(sample).map(k => ({id: k, title: k}));
  const csvWriter = createObjectCsvWriter({ path: filePath, header });
  await csvWriter.writeRecords(rows);
}
