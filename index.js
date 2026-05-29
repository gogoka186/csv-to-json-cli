#!/usr/bin/env node
const fs = require('fs');
function csvToJson(csv) {
  const lines = csv.trim().split('\n');
  const headers = lines[0].split(',').map(h => h.trim());
  return lines.slice(1).map(line => {
    const values = line.split(',').map(v => v.trim());
    return headers.reduce((obj, header, i) => {
      obj[header] = values[i];
      return obj;
    }, {});
  });
}
if (require.main === module) {
  const file = process.argv[2];
  if (!file) {
    console.error('Usage: csv-to-json <file.csv>');
    process.exit(1);
  }
  const csv = fs.readFileSync(file, 'utf8');
  console.log(JSON.stringify(csvToJson(csv), null, 2));
}
module.exports = csvToJson;
