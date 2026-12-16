import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { regionalRules } from './regional-holiday-rules.mjs';
import { holidayDate, holidayState } from '../assets/holiday-dates.mjs';
import { toolFormatters, interpolate } from '../assets/tool-i18n.mjs';

const read = path => JSON.parse(readFileSync(new URL(`../${path}`, import.meta.url), 'utf8'));
const english = read('_data/tools/en.json');
const formats = read('_data/tool_formats.json');
const holidays = read('_data/holidays.json');
const rules = Object.fromEntries(holidays.map(h => [h.slug, h.rule]));
const tokens = value => [...value.matchAll(/\{(\w+)\}/g)].map(match => match[1]).sort();

test('all 40 tool catalogs include every translated string, placeholder, and holiday name', () => {
  const files = readdirSync(new URL('../_data/tools/', import.meta.url)).filter(file => file.endsWith('.json'));
  assert.equal(files.length, 40);
  assert.deepEqual(files.map(file => file.slice(0, -5)).sort(), Object.keys(formats).sort());
  for (const file of files) {
    const catalog = read(`_data/tools/${file}`);
    assert.deepEqual(Object.keys(catalog.strings).sort(), Object.keys(english.strings).sort(), file);
    for (const [key, value] of Object.entries(catalog.strings)) {
      assert.ok(typeof value === 'string' && value.trim(), `${file}: ${key}`);
      assert.deepEqual(tokens(value), tokens(english.strings[key]), `${file}: ${key} placeholders`);
    }
    assert.deepEqual(Object.keys(catalog.holidays).sort(), Object.keys(rules).sort(), file);
    for (const [slug, value] of Object.entries(catalog.holidays)) {
      assert.deepEqual(Object.keys(value).sort(), Object.keys(english.holidays[slug]).sort(), `${file}: ${slug}`);
      assert.ok(value.name.trim(), `${file}: ${slug}.name`);
    }
  }
});

test('calculator search titles cover every locale', () => {
  const seo = read('_data/holiday_seo.json');
  assert.deepEqual(Object.keys(seo).sort(), Object.keys(formats).sort());
  for (const [locale, entry] of Object.entries(seo)) {
    assert.ok(entry.days_title?.trim(), `${locale}: days_title`);
    if (entry.anniversary_title) assert.ok(entry.anniversary_description?.trim() && entry.anniversary_description.length <= 160, `${locale}: anniversary_description`);
  }
});

test('regional holidays follow their published rules and roll over after the day', () => {
  const cases = [
    ['thanksgiving','CA','2026-10-12','2027-10-11'],
    ['mothers-day','GB','2026-03-15','2027-03-07'],
    ['mothers-day','MX','2026-05-10','2027-05-10'],
    ['fathers-day','AU','2026-09-06','2027-09-05']
  ];
  for (const [slug, country, date, nextDate] of cases) {
    const observance = regionalRules[country][slug];
    assert.ok(observance.source.startsWith('https://'));
    assert.equal(holidayDate(observance.rule, 2026), date);
    assert.equal(holidayState(observance.rule, date).days, 0);
    const tomorrow = new Date(`${date}T00:00:00Z`); tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
    assert.equal(holidayState(observance.rule, tomorrow.toISOString().slice(0,10)).date, nextDate);
  }
  assert.equal(holidayDate(regionalRules.GB['mothers-day'].rule, 2024), '2024-03-10');
  assert.deepEqual(Object.entries(regionalRules).flatMap(([country, observances]) => Object.keys(observances).map(slug => `${slug}@${country}`)).sort(), cases.map(([slug, country]) => `${slug}@${country}`).sort());
});

test('date formatting keeps Gregorian years in every locale and localizes units', () => {
  for (const locale of Object.keys(formats)) {
    const fmt = toolFormatters(locale);
    const text = fmt.date('2026-12-25');
    assert.ok(text && !text.includes('Invalid'), locale);
    assert.equal(new Intl.DateTimeFormat(locale, { calendar:'gregory' }).resolvedOptions().calendar, 'gregory');
    assert.ok(fmt.unit(1, 'day'));
    assert.ok(fmt.list([fmt.unit(2, 'week'), fmt.unit(3, 'day')]));
    assert.deepEqual(Object.keys(formats[locale]), ['full'], `${locale}: tool-date.html renders only the full style`);
    for (const [style, format] of Object.entries(formats[locale])) {
      assert.ok(!tokens(format.pattern).some(key => !['year','month','day','weekday'].includes(key)), `${locale}: ${style}`);
      assert.equal(format.years['2026'] === undefined, false);
    }
  }
  assert.equal(toolFormatters('fr').unit(1, 'day'), '1\u00a0jour');
  assert.equal(toolFormatters('ja').date('2026-12-25', {weekday:undefined}), '2026年12月25日');
  assert.equal(interpolate('{holiday}: {date}', {holiday:'Noël',date:'25 décembre'}), 'Noël: 25 décembre');
});
