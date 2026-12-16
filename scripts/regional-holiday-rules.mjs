// Regional observances that differ from the default rule in _data/holidays.json.
// scripts/generate-holiday-dates.mjs turns each into "slug@COUNTRY" dates, which the
// days-until calculator uses for locales with a matching holiday_country in _data/locales.yml.
export const regionalRules = {
  CA: { thanksgiving: { rule: { type:'weekday',month:10,weekday:1,occurrence:2 }, source:'https://www.canada.ca/en/library-archives/services/public/visit/holiday-closures.html' } },
  GB: { 'mothers-day': { rule: { type:'easter-offset',offset:-21 }, source:'https://www.churchofengland.org/media/stories-and-features/mothering-sunday-what-are-its-origins-church' } },
  AU: { 'fathers-day': { rule: { type:'weekday',month:9,weekday:0,occurrence:1 }, source:'https://www.islhd.health.nsw.gov.au/sites/default/files/Health_Promotion/Healthy_schools/2026_Schools_Calendar.pdf' } },
  MX: { 'mothers-day': { rule: { type:'fixed',month:5,day:10 }, source:'https://www.inegi.org.mx/contenidos/saladeprensa/aproposito/2023/EAP_10Mayo23.pdf' } }
};
