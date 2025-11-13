#!/usr/bin/env node
import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';
import { readExcel } from './excelReader.js';
import { validateRow } from './validate.js';
import { transformRow } from './transform.js';
import { writeCsv } from './csvWriter.js';

const argv = yargs(hideBin(process.argv))
  .option('input', { type: 'string', alias: 'i', demandOption: true, describe: 'Input Excel/CSV file path' })
  .option('output', { type: 'string', alias: 'o', demandOption: true, describe: 'Output CSV file path' })
  .option('cohort', { type: 'string', alias: 'c', describe: 'Cohort override value' })
  .help()
  .argv;

async function main() {
  const { input, output, cohort } = argv;
  console.log(`Reading ${input} ...`);
  let rows;
  try {
    rows = readExcel(input);
  } catch (err) {
    console.error('Failed to read input:', err.message);
    process.exit(1);
  }

  const processed = [];
  const errors = [];
  let rowIndex = 0;
  for (const r of rows) {
    rowIndex++;
    const v = validateRow(r, rowIndex);
    if (v.length > 0) {
      errors.push({row: rowIndex, errors: v});
      continue;
    }
    try {
      const out = transformRow(r, cohort);
      processed.push(out);
    } catch (err) {
      errors.push({row: rowIndex, errors: [err.message]});
    }
  }

  try {
    await writeCsv(output, processed);
  } catch (err) {
    console.error('Failed to write output:', err.message);
    process.exit(1);
  }

  // Stats
  console.log('Conversion complete');
  console.log(`Total rows read: ${rows.length}`);
  console.log(`Total converted: ${processed.length}`);
  console.log(`Total errors/skipped: ${errors.length}`);
  if (errors.length > 0) {
    console.log('Errors:');
    errors.slice(0, 20).forEach(e => console.log(`Row ${e.row}: ${e.errors.join('; ')}`));
  }
}

main();
