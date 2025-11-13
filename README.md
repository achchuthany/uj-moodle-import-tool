# Excel to Moodle CSV Converter

Converts an Excel/CSV file containing student records into a Moodle user upload CSV.

Usage

```sh
node src/index.js --input data.xlsx --output moodle-users.csv
```

Features

- Reads Excel (.xlsx) or CSV files using `xlsx`.
- Validates required fields, email format, and phone numbers.
- Generates username, password, and lastname per rules.
- Conditionally includes `idnumber` and `cohort1` when data is available.

Assumptions

- `Reg.No` has a pattern including year and codes, e.g. `UJ/EX/2025/CTM/B1/017`.
- Cohort extraction is heuristic: concatenates alpha parts found after year in Reg.No.

Files

- `src/index.js` CLI entry
- `src/excelReader.js` reads input file
- `src/validate.js` validation helpers
- `src/transform.js` data transformation
- `src/csvWriter.js` writes the moodle CSV

Sample files in `samples/` show expected input and output.
