import { readFileSync, writeFileSync } from 'node:fs';
import { holidayDate } from '../assets/holiday-dates.mjs';
import { regionalRules } from './regional-holiday-rules.mjs';

const source = new URL('../_data/holidays.json', import.meta.url);
const destination = new URL('../_data/holiday_dates.json', import.meta.url);
const holidays = JSON.parse(readFileSync(source, 'utf8'));
// Checked in so the Jekyll build needs no custom plugin.
const years = rule => Array.from({ length: 101 }, (_, index) => holidayDate(rule, 2020 + index));
const dates = Object.fromEntries(holidays.map(holiday => [holiday.slug, years(holiday.rule)]));
// Regional observances ("slug@COUNTRY") give the days-until calculator local dates in static HTML.
for (const [country, observances] of Object.entries(regionalRules)) {
  for (const [slug, observance] of Object.entries(observances)) dates[`${slug}@${country}`] = years(observance.rule);
}
const output = `${JSON.stringify(dates, null, 2)}\n`;
if (process.argv.includes('--check')) {
  if (readFileSync(destination, 'utf8') !== output) {
    throw new Error('Holiday dates changed. Run node scripts/generate-holiday-dates.mjs');
  }
  console.log('Holiday date data is up to date (2020–2120).');
} else {
  writeFileSync(destination, output);
  console.log('Generated holiday dates for 2020–2120.');
}
